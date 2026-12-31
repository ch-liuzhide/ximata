export type PlatformTarget = 'web';

export interface ViewportMetrics {
  /** 屏幕物理逻辑宽高（CSS px） */
  windowWidth: number;
  windowHeight: number;
  dpr: number;
  /** 安全区内边距（刘海/全面屏避让） */
  safeInsetLeft: number;
  safeInsetRight: number;
  safeInsetTop: number;
  safeInsetBottom: number;
}

/**
 * Web 平台抽象契约（src/core 与 src/ui 仅允许依赖此接口）
 */
export interface IPlatformBridge {
  readonly target: PlatformTarget;

  getViewport(): ViewportMetrics;
  onResize(cb: (metrics: ViewportMetrics) => void): void;

  /** 解析 Web 资源路径（统一使用 .webp） */
  resolveAssetUrl(logicalPath: string): string;

  /** 播放 16:9 全屏 H.264 MP4 关键剧情片段 */
  playFullscreenVideoCG(url: string, skippable?: boolean): Promise<void>;

  /** 本地持久化读写 */
  getStorage(key: string): string | null;
  setStorage(key: string, value: string): void;
}
