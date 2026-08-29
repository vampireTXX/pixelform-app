import { LOGO_MARK } from '../data';
import { PixelSvg } from './PixelSvg';

const NAV_ITEMS = [
  { label: '模块库', active: true },
  { label: '网格系统', active: false },
  { label: '主题定制', active: false },
  { label: '文档', active: false },
];

export function Header() {
  return (
    <header className="flex h-[76px] w-full items-center justify-between bg-[var(--color-bg)] px-[64px]">
      {/* Logo 组 */}
      <a href="#" className="flex items-center gap-[12px]">
        <PixelSvg rects={LOGO_MARK} width={28} height={28} />
        <span className="font-noto text-[18px] font-bold leading-none text-[var(--color-text-primary)]">
          像素格子
        </span>
        <span className="font-press-start text-[9px] leading-none text-[var(--color-green)]">
          PIXELFORM
        </span>
      </a>

      {/* 导航链接 */}
      <nav className="flex items-center gap-[36px]">
        {NAV_ITEMS.map((item) => (
          <a
            key={item.label}
            href="#"
            className={`font-noto text-[15px] leading-none ${
              item.active
                ? 'font-medium text-[var(--color-text-primary)]'
                : 'font-normal text-[var(--color-text-secondary)]'
            }`}
          >
            {item.label}
          </a>
        ))}
      </nav>

      {/* 头部 CTA：荧光绿底 + 4px 硬边粉影 */}
      <button
        type="button"
        className="flex items-center justify-center bg-[var(--color-green)] px-[22px] py-[12px] font-noto text-[14px] font-semibold leading-none text-[var(--color-bg)] shadow-[4px_4px_0_var(--color-pink)] transition-transform hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_var(--color-pink)] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none"
      >
        开始拼装
      </button>
    </header>
  );
}
