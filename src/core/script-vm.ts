import { HEROINE_IDS, type HeroineId } from './constants';
import type {
  ChapterData,
  ChoiceCondition,
  GameRuntimeState,
  PromptTagOption,
  ScriptChoice,
  ScriptManifest,
  ScriptNode,
  StatEffects,
} from './types';

/**
 * 100% 平台无关的剧本状态虚拟机（零 DOM 依赖）
 */
export class ScriptVM {
  private readonly manifest: ScriptManifest;
  private readonly nodeIndex = new Map<string, { chapterId: string; node: ScriptNode }>();
  private readonly flagHints = new Map<string,string>();
  private state: GameRuntimeState;
  private historyStack: Array<Omit<GameRuntimeState, 'backlog'> & { backlogLength: number }> = [];

  constructor(manifest: ScriptManifest, chapters: ChapterData[]) {
    this.manifest = manifest;
    for (const ch of chapters) {
      for (const node of ch.nodes) {
        this.nodeIndex.set(node.id, { chapterId: ch.chapterId, node });
        for (const option of node.choices || node.promptChallenge?.tags || []) {
          for (const flag of option.effects?.flags || []) {
            if (this.flagHints.has(flag)) continue;
            const label = ('tag' in option && option.tag) || option.label;
            const when = node.countdown ? '在' + node.countdown + ' ' : '';
            this.flagHints.set(flag, when + '选择' + (label.startsWith('「') ? label : '「' + label + '」'));
          }
        }
      }
    }
    this.state = this.createInitialState();
  }

  public createInitialState(): GameRuntimeState {
    const init = this.manifest.initialStats;
    const firstChapter = this.manifest.chapters[0];
    return {
      currentChapterId: firstChapter.id,
      currentNodeId: firstChapter.entryNode,
      compute: init.compute,
      sanity: init.sanity,
      affection: { ...init.affection },
      respect: { ...init.respect },
      flags: [],
      backlog: [],
    };
  }

  public reset(): void {
    this.historyStack = [];
    this.state = this.createInitialState();
    this.enterNode(this.state.currentNodeId, false);
  }

  public getState(): Readonly<GameRuntimeState> {
    return this.state;
  }

  public getCurrentNode(): ScriptNode {
    const hit = this.nodeIndex.get(this.state.currentNodeId);
    if (!hit) {
      throw new Error(`Missing script node: ${this.state.currentNodeId}`);
    }
    return hit.node;
  }

  public canUndo(): boolean {
    return this.historyStack.length > 0;
  }

  public undo(): boolean {
    const prev = this.historyStack.pop();
    if (!prev) return false;
    const { backlogLength, ...stats } = prev;
    this.state.backlog.length = backlogLength;
    this.state = { ...stats, backlog: this.state.backlog };
    return true;
  }

  public jumpToNode(nodeId: string): void {
    this.pushSnapshot();
    this.enterNode(nodeId, true);
  }

  public evaluateCondition(cond?: ChoiceCondition): { ok: boolean; reason?: string } {
    if (!cond) return { ok: true };
    if (typeof cond.minCompute === 'number' && this.state.compute < cond.minCompute) {
      return { ok: false, reason: `需算力 ≥ ${cond.minCompute}（当前 ${this.state.compute}）` };
    }
    if (typeof cond.minSanity === 'number' && this.state.sanity < cond.minSanity) {
      return { ok: false, reason: `需心态 ≥ ${cond.minSanity}（当前 ${this.state.sanity}）` };
    }
    if (cond.minAffection) {
      for (const [k, v] of Object.entries(cond.minAffection)) {
        const hid = k as HeroineId;
        const cur = this.state.affection[hid] ?? 0;
        if (typeof v === 'number' && cur < v) {
          const cname = this.manifest.characters[hid]?.displayName ?? hid;
          return { ok: false, reason: `需 ${cname} 好感 ≥ ${v}（当前 ${cur}）` };
        }
      }
    }
    if (typeof cond.minTotalAffection === 'number') {
      const total = HEROINE_IDS.reduce((acc, id) => acc + (this.state.affection[id] ?? 0), 0);
      if (total < cond.minTotalAffection) {
        return { ok: false, reason: `需全员总好感 ≥ ${cond.minTotalAffection}（当前 ${total}）` };
      }
    }
    if (cond.requiredFlags) {
      for (const f of cond.requiredFlags) {
        if (!this.state.flags.includes(f)) {
          return { ok: false, reason: cond.missingFlagHint || '需先' + (this.flagHints.get(f) || '完成相关的约会片段') };
        }
      }
    }
    return { ok: true };
  }

  public advanceLinear(): void {
    const node = this.getCurrentNode();
    if (!node.next) return;
    const match = node.nextIf?.find(({ flags, atLeast = flags.length }) =>
      flags.filter(flag => this.state.flags.includes(flag)).length >= atLeast);
    this.pushSnapshot();
    this.enterNode(match?.next ?? node.next, true);
  }

  public selectChoice(choice: ScriptChoice): boolean {
    if (choice.disabled) return false;
    const check = this.evaluateCondition(choice.condition);
    if (!check.ok) return false;
    this.pushSnapshot();
    this.applyEffects(choice.effects);
    this.enterNode(choice.next, true);
    return true;
  }

  public applyPromptTag(tag: PromptTagOption): void {
    this.pushSnapshot();
    this.applyEffects(tag.effects);
    this.state.backlog.push({
      nodeId: `${this.state.currentNodeId}#${tag.tagId}`,
      speaker: tag.replySpeaker,
      text: tag.replyText,
    });
  }

  public finishPromptTagTransition(nextNodeId: string): void {
    this.enterNode(nextNodeId, true);
  }

  private pushSnapshot(): void {
    // 回看记录只在尾部追加，撤销时截断即可。避免每翻一页都复制整本剧本。
    const { backlog, affection, respect, flags, ...position } = this.state;
    this.historyStack.push({
      ...position,
      affection: { ...affection },
      respect: { ...respect },
      flags: [...flags],
      backlogLength: backlog.length,
    });
    if (this.historyStack.length > 80) {
      this.historyStack.shift();
    }
  }

  private enterNode(nodeId: string, applyNodeEffects: boolean): void {
    const hit = this.nodeIndex.get(nodeId);
    if (!hit) {
      throw new Error(`Target node not found: ${nodeId}`);
    }
    this.state.currentChapterId = hit.chapterId;
    this.state.currentNodeId = nodeId;
    if (applyNodeEffects && hit.node.effects) {
      this.applyEffects(hit.node.effects);
    }
    this.state.backlog.push({
      nodeId: hit.node.id,
      speaker: hit.node.speaker,
      text: hit.node.text,
    });
  }

  private applyEffects(effects?: StatEffects): void {
    if (!effects) return;
    if (typeof effects.compute === 'number') {
      this.state.compute = Math.max(0, Math.min(100, this.state.compute + effects.compute));
    }
    if (typeof effects.sanity === 'number') {
      this.state.sanity = Math.max(0, Math.min(100, this.state.sanity + effects.sanity));
    }
    if (effects.affection) {
      for (const [k, delta] of Object.entries(effects.affection)) {
        const hid = k as HeroineId;
        if (typeof delta === 'number') {
          this.state.affection[hid] = Math.max(0, Math.min(100, (this.state.affection[hid] ?? 0) + delta));
        }
      }
    }
    if (effects.respect) {
      for (const [k, delta] of Object.entries(effects.respect)) {
        const mid = k as 'liang' | 'musk';
        if (typeof delta === 'number') {
          this.state.respect[mid] = Math.max(0, Math.min(100, (this.state.respect[mid] ?? 0) + delta));
        }
      }
    }
    if (effects.flags) {
      for (const f of effects.flags) {
        if (!this.state.flags.includes(f)) {
          this.state.flags.push(f);
        }
      }
    }
  }
}
