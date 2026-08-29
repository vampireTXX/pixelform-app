import { FOOTER_COLUMNS, FOOTER_STRIP, LOGO_MARK } from '../data';
import { PixelSvg } from './PixelSvg';

export function Footer() {
  return (
    <footer className="flex w-full flex-col bg-[var(--color-bg)]">
      {/* 页脚像素渐变条：30 格 × 48px */}
      <div className="flex h-[24px] w-full">
        {FOOTER_STRIP.map((cell, i) => (
          <div
            key={i}
            className="h-[24px] flex-1"
            style={{ backgroundColor: cell.color, opacity: cell.opacity }}
          />
        ))}
      </div>

      {/* 页脚主体 */}
      <div className="flex w-full items-start justify-between gap-[80px] px-[64px] py-[56px]">
        {/* 品牌列 */}
        <div className="flex w-[300px] flex-col gap-[16px]">
          <PixelSvg rects={LOGO_MARK} width={28} height={28} />
          <span className="font-noto text-[16px] font-bold leading-none text-[var(--color-text-primary)]">
            像素格子 PIXELFORM
          </span>
          <p className="w-[280px] whitespace-pre-line font-noto text-[13px] leading-[22px] text-[var(--color-text-muted)]">
            {'方块即组件，网格即秩序。\n从最小的像素颗粒，拼装无限视觉可能。'}
          </p>
        </div>

        {/* 链接列 */}
        {FOOTER_COLUMNS.map((column) => (
          <div key={column.title} className="flex flex-col gap-[14px]">
            <span className="font-silkscreen text-[10px] leading-none tracking-[2px] text-[var(--color-green)]">
              {column.title}
            </span>
            {column.links.map((link) => (
              <a
                key={link}
                href="#"
                className="font-noto text-[13px] leading-none text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-text-primary)]"
              >
                {link}
              </a>
            ))}
          </div>
        ))}
      </div>

      {/* 页脚底栏 */}
      <div className="flex w-full items-center justify-between bg-[var(--color-bottom)] px-[64px] py-[20px]">
        <span className="font-noto text-[12px] leading-none text-[var(--color-text-muted)]">
          Copyright 2026 PIXELFORM 像素格子 · 保留所有权利
        </span>
        <span className="font-noto text-[12px] leading-none text-[var(--color-text-muted)]">
          京ICP备2026000000号-1
        </span>
      </div>
    </footer>
  );
}
