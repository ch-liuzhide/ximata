/** 全端统一 16:9 横屏逻辑设计分辨率 */
export const DESIGN_WIDTH = 1920;
export const DESIGN_HEIGHT = 1080;
export const DESIGN_ASPECT = DESIGN_WIDTH / DESIGN_HEIGHT;

export type HeroineId =
  | 'chatgpt'
  | 'claude'
  | 'gemini'
  | 'deepseek'
  | 'grok'
  | 'qwen'
  | 'doubao';

export type MogulId = 'dario' | 'liang' | 'musk' | 'huang';

export type SpeakerId = HeroineId | MogulId | 'player' | 'narrator'
  | 'alec' | 'yiming' | 'rider-qiang' | 'film-li' | 'cafe-staff';

export const HEROINE_IDS: readonly HeroineId[] = [
  'chatgpt',
  'claude',
  'gemini',
  'deepseek',
  'grok',
  'qwen',
  'doubao',
] as const;
