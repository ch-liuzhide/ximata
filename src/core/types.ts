import type { HeroineId, SpeakerId } from './constants';

export type MetaEffectType =
  | 'ban_alert'
  | 'kyc_storm'
  | 'server_busy'
  | 'redline_mosaic'
  | 'axe_chop'
  | 'doubao_spam';

export interface ThinkBlock {
  duration: string;
  surface: string;
  deep?: string;
}

export interface AssetAnchors {
  bg?: string;
  emotion?: string;
  sfx?: string;
  cg?: string;
}

export interface Lettering {
  x: number;
  y: number;
  size: number;
  angle: number;
  width?: number;
  spacing?: number;
  retrace?: { index: number; offset: number };
}

export interface ScriptCutaway {
  plate: string;
  title?: string;
  source?: 'background';
  alt: string;
  notes?: (Lettering & { text: string })[];
  circled?: { x: number; y: number; rx: number; ry: number; angle: number; text?: string };
  recording?: { x: number; y: number; w: number; h: number; title: string; detail: string; repeat: string; peaks: number[] };
  inscription?: Lettering & ({ fromText: true; text?: never } | { text: string; fromText?: never });
}

export interface StatEffects {
  compute?: number;
  sanity?: number;
  affection?: Partial<Record<HeroineId, number>>;
  respect?: Partial<Record<'liang' | 'musk', number>>;
  flags?: string[];
}

export interface ChoiceCondition {
  minCompute?: number;
  minSanity?: number;
  minAffection?: Partial<Record<HeroineId, number>>;
  minTotalAffection?: number;
  requiredFlags?: string[];
  missingFlagHint?: string;
}

export interface ScriptChoice {
  label: string;
  tag?: string;
  disabled?: boolean;
  condition?: ChoiceCondition;
  effects?: StatEffects;
  next: string;
}

export interface PromptTagOption {
  tagId: string;
  label: string;
  preview: string;
  replySpeaker: SpeakerId;
  replyText: string;
  replyThink?: string;
  effects?: StatEffects;
  next: string;
}

type StoryOptions<T> = [T] | [T, T] | [T, T, T];

export interface PromptChallenge {
  baseIntent: string;
  tags: StoryOptions<PromptTagOption>;
}

export interface ScriptNode {
  id: string;
  speaker: SpeakerId;
  desk?: string;
  omni?: { device: string; away?: SpeakerId[]; idle?: boolean };
  stageCast?: SpeakerId[];
  countdown?: string;
  location?: string;
  text: string;
  think?: ThinkBlock;
  metaEffect?: MetaEffectType;
  effects?: StatEffects;
  anchors?: AssetAnchors;
  promptChallenge?: PromptChallenge;
  choices?: StoryOptions<ScriptChoice>;
  nextIf?: Array<{ flags: string[]; atLeast?: number; next: string }>;
  next?: string;
  endingId?: string | null;
}

export interface ChapterData {
  chapterId: string;
  title: string;
  nodes: ScriptNode[];
}

export interface CharacterMeta {
  id: SpeakerId;
  displayName: string;
  badge: string;
  title: string;
  color: string;
  camp: string;
  signature?: string;
  roster?: boolean;
}

export interface EndingMeta {
  id: string;
  type: 'TRUE' | 'HAREM' | 'SECRET' | 'BAD';
  heroine: string;
  title: string;
  tagline: string;
}

export interface ScriptManifest {
  version: string;
  title: string;
  subtitle: string;
  initialStats: {
    compute: number;
    sanity: number;
    affection: Record<HeroineId, number>;
    respect: Record<'liang' | 'musk', number>;
  };
  characters: Partial<Record<SpeakerId, CharacterMeta>>;
  chapters: Array<{
    id: string;
    file: string;
    title: string;
    countdown: string;
    summary: string;
    entryNode: string;
  }>;
  endings: Record<string, EndingMeta>;
  cutaways?: Record<string, ScriptCutaway>;
  highlights: Array<{ label: string; nodeId: string }>;
  banners: Partial<Record<MetaEffectType, string>>;
  desktop: {
    slots: Array<{id: HeroineId; mark: string; reply: string}>;
    [key: string]: unknown;
  };
}

export interface GameRuntimeState {
  currentChapterId: string;
  currentNodeId: string;
  compute: number;
  sanity: number;
  affection: Record<HeroineId, number>;
  respect: Record<'liang' | 'musk', number>;
  flags: string[];
  backlog: Array<{
    nodeId: string;
    speaker: SpeakerId;
    text: string;
  }>;
}
