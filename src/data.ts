/**
 * 像素矩形数据 —— 逐条取自设计稿节点坐标（x / y / w / h / 颜色 / 不透明度）
 */

export interface PixelRect {
  x: number;
  y: number;
  w: number;
  h: number;
  color: string;
  opacity?: number;
}

const GREEN = 'var(--color-green)';
const PINK = 'var(--color-pink)';
const YELLOW = 'var(--color-yellow)';
const P1 = 'var(--pixel-1)';
const P2 = 'var(--pixel-2)';
const P4 = 'var(--pixel-4)';

/** Logo 像素标（28×28） */
export const LOGO_MARK: PixelRect[] = [
  { x: 0, y: 0, w: 12, h: 12, color: GREEN },
  { x: 16, y: 0, w: 12, h: 12, color: 'var(--pixel-3)' },
  { x: 0, y: 16, w: 12, h: 12, color: PINK },
  { x: 16, y: 16, w: 12, h: 12, color: P4 },
];

/** Hero 左侧像素颗粒装饰（160×280） */
export const GRAIN_LEFT: PixelRect[] = [
  { x: 10, y: 30, w: 14, h: 14, color: GREEN },
  { x: 48, y: 72, w: 14, h: 14, color: P2 },
  { x: 20, y: 150, w: 28, h: 28, color: P1 },
  { x: 60, y: 190, w: 14, h: 14, color: PINK, opacity: 0.9 },
  { x: 0, y: 240, w: 14, h: 14, color: P4 },
  { x: 90, y: 40, w: 14, h: 14, color: P1 },
  { x: 120, y: 110, w: 28, h: 28, color: YELLOW, opacity: 0.85 },
  { x: 80, y: 130, w: 14, h: 14, color: GREEN, opacity: 0.6 },
  { x: 110, y: 220, w: 14, h: 14, color: P2 },
  { x: 30, y: 90, w: 14, h: 14, color: PINK, opacity: 0.5 },
  { x: 140, y: 260, w: 14, h: 14, color: GREEN, opacity: 0.4 },
];

/** Hero 右侧像素颗粒装饰（160×280） */
export const GRAIN_RIGHT: PixelRect[] = [
  { x: 30, y: 60, w: 14, h: 14, color: PINK, opacity: 0.8 },
  { x: 80, y: 20, w: 28, h: 28, color: P1 },
  { x: 120, y: 140, w: 14, h: 14, color: GREEN },
  { x: 60, y: 180, w: 14, h: 14, color: YELLOW, opacity: 0.7 },
  { x: 20, y: 240, w: 28, h: 28, color: P2 },
  { x: 100, y: 260, w: 14, h: 14, color: PINK, opacity: 0.4 },
  { x: 140, y: 60, w: 14, h: 14, color: P4 },
  { x: 0, y: 140, w: 14, h: 14, color: GREEN, opacity: 0.5 },
  { x: 90, y: 90, w: 14, h: 14, color: P1 },
];

/** Hero 像素模块条（760×72） */
export const PIXEL_STRIP: PixelRect[] = [
  { x: 0, y: 40, w: 16, h: 32, color: GREEN },
  { x: 20, y: 56, w: 16, h: 16, color: P2 },
  { x: 40, y: 24, w: 24, h: 48, color: PINK },
  { x: 68, y: 40, w: 16, h: 32, color: P1 },
  { x: 88, y: 8, w: 32, h: 64, color: GREEN },
  { x: 124, y: 56, w: 16, h: 16, color: YELLOW },
  { x: 144, y: 32, w: 24, h: 40, color: P2 },
  { x: 172, y: 24, w: 16, h: 48, color: PINK },
  { x: 192, y: 48, w: 16, h: 24, color: GREEN, opacity: 0.5 },
  { x: 212, y: 40, w: 32, h: 32, color: P1 },
  { x: 248, y: 16, w: 16, h: 56, color: YELLOW },
  { x: 268, y: 48, w: 16, h: 24, color: P2 },
  { x: 288, y: 24, w: 24, h: 48, color: GREEN },
  { x: 316, y: 56, w: 16, h: 16, color: PINK, opacity: 0.6 },
  { x: 336, y: 32, w: 16, h: 40, color: P1 },
  { x: 356, y: 16, w: 32, h: 56, color: P2 },
  { x: 392, y: 48, w: 16, h: 24, color: GREEN },
  { x: 412, y: 24, w: 16, h: 48, color: YELLOW, opacity: 0.8 },
  { x: 432, y: 40, w: 24, h: 32, color: P1 },
  { x: 460, y: 8, w: 16, h: 64, color: PINK },
  { x: 480, y: 56, w: 16, h: 16, color: GREEN, opacity: 0.5 },
  { x: 500, y: 32, w: 32, h: 40, color: P2 },
  { x: 536, y: 24, w: 16, h: 48, color: GREEN },
  { x: 556, y: 56, w: 16, h: 16, color: P1 },
  { x: 576, y: 16, w: 24, h: 56, color: YELLOW, opacity: 0.8 },
  { x: 604, y: 40, w: 16, h: 32, color: PINK, opacity: 0.7 },
  { x: 624, y: 48, w: 16, h: 24, color: P1 },
  { x: 644, y: 24, w: 32, h: 48, color: GREEN },
  { x: 680, y: 56, w: 16, h: 16, color: P2 },
  { x: 700, y: 32, w: 16, h: 40, color: PINK },
  { x: 720, y: 48, w: 16, h: 24, color: GREEN, opacity: 0.6 },
  { x: 740, y: 16, w: 16, h: 56, color: YELLOW },
];

/** 数据统计条 */
export interface StatChip {
  value: string;
  valueColor: string;
  label: string;
}

export const STAT_CHIPS: StatChip[] = [
  { value: '128+', valueColor: 'var(--color-green)', label: '基础模块' },
  { value: '16px', valueColor: 'var(--color-yellow)', label: '原子网格' },
  { value: '0', valueColor: 'var(--color-pink)', label: '圆角半径' },
  { value: 'INF', valueColor: 'var(--color-green)', label: '拼装组合' },
];

/** 页脚像素渐变条（30 格 × 48px = 1440px） */
export interface StripCell {
  color: string;
  opacity: number;
}

export const FOOTER_STRIP: StripCell[] = [
  { color: GREEN, opacity: 1 },
  { color: GREEN, opacity: 0.8 },
  { color: GREEN, opacity: 0.55 },
  { color: GREEN, opacity: 0.4 },
  { color: GREEN, opacity: 0.7 },
  { color: GREEN, opacity: 0.9 },
  { color: 'var(--strip-1)', opacity: 1 },
  { color: 'var(--strip-1)', opacity: 0.75 },
  { color: 'var(--strip-1)', opacity: 0.5 },
  { color: 'var(--strip-2)', opacity: 0.85 },
  { color: 'var(--strip-2)', opacity: 1 },
  { color: 'var(--strip-2)', opacity: 0.6 },
  { color: 'var(--strip-3)', opacity: 0.9 },
  { color: 'var(--strip-3)', opacity: 1 },
  { color: 'var(--strip-3)', opacity: 0.65 },
  { color: 'var(--strip-4)', opacity: 1 },
  { color: 'var(--strip-4)', opacity: 0.8 },
  { color: 'var(--strip-4)', opacity: 0.55 },
  { color: 'var(--strip-5)', opacity: 0.9 },
  { color: 'var(--strip-5)', opacity: 1 },
  { color: 'var(--strip-5)', opacity: 0.6 },
  { color: 'var(--strip-6)', opacity: 0.85 },
  { color: 'var(--strip-6)', opacity: 1 },
  { color: 'var(--strip-6)', opacity: 0.55 },
  { color: PINK, opacity: 0.7 },
  { color: PINK, opacity: 0.9 },
  { color: PINK, opacity: 0.6 },
  { color: PINK, opacity: 0.8 },
  { color: PINK, opacity: 1 },
  { color: PINK, opacity: 0.45 },
];

/** 页脚链接列 */
export interface FooterLinkColumn {
  title: string;
  links: string[];
}

export const FOOTER_COLUMNS: FooterLinkColumn[] = [
  { title: 'PRODUCT', links: ['模块库', '网格规范', '主题商店'] },
  { title: 'RESOURCES', links: ['文档', '更新日志', '像素实验室'] },
  { title: 'COMMUNITY', links: ['GitHub', 'Discord', '微信社群'] },
];
