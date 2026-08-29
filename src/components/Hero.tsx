import { GRAIN_LEFT, GRAIN_RIGHT, PIXEL_STRIP, STAT_CHIPS } from '../data';
import { PixelSvg } from './PixelSvg';

export function Hero() {
  return (
    <section className="relative flex w-full flex-col items-center gap-[28px] bg-[var(--color-bg)] px-[64px] pb-[110px] pt-[96px]">
      {/* 像素颗粒装饰 —— 绝对定位，坐标取自设计稿 */}
      <div className="absolute left-[70px] top-[150px]">
        <PixelSvg rects={GRAIN_LEFT} width={160} height={280} />
      </div>
      <div className="absolute left-[1210px] top-[190px]">
        <PixelSvg rects={GRAIN_RIGHT} width={160} height={280} />
      </div>

      {/* 版本徽章 */}
      <div className="flex items-center justify-center border border-[var(--color-border)] bg-[var(--color-surface-2)] px-[18px] py-[10px]">
        <span className="font-silkscreen text-[10px] leading-none tracking-[1px] text-[var(--color-green)]">
          V1.0 // MODULAR PIXEL SYSTEM
        </span>
      </div>

      {/* 主标题 */}
      <h1 className="flex flex-col items-center">
        <span className="font-noto text-[76px] font-black leading-[100px] tracking-normal text-[var(--color-text-primary)]">
          以像素为原子
        </span>
        <span className="flex items-baseline font-noto text-[76px] font-black leading-[100px] tracking-normal">
          <span className="text-[var(--color-text-primary)]">拼装你的</span>
          <span className="title-green-glow text-[var(--color-green)]">视觉世界</span>
        </span>
      </h1>

      {/* 英文像素标语 */}
      <p className="font-press-start text-[15px] leading-none tracking-[3px] text-[var(--color-pink)]">
        EVERY PIXEL IS A MODULE
      </p>

      {/* 副标题 */}
      <p className="w-[620px] text-center font-noto text-[17px] leading-[30px] text-[var(--color-text-secondary)]">
        一套以 16px 像素网格为原子的模块化视觉系统。方块即组件，网格即秩序——从最小的颗粒出发，拼装出任意规模的界面与品牌表达。
      </p>

      {/* CTA 按钮组 */}
      <div className="flex items-center gap-[20px]">
        <button
          type="button"
          className="flex items-center justify-center bg-[var(--color-green)] px-[40px] py-[18px] font-noto text-[17px] font-semibold leading-none text-[var(--color-bg)] shadow-[6px_6px_0_var(--color-pink)] transition-transform hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[4px_4px_0_var(--color-pink)] active:translate-x-[6px] active:translate-y-[6px] active:shadow-none"
        >
          进入模块库
        </button>
        <button
          type="button"
          className="flex items-center justify-center border border-[var(--color-border-btn)] bg-[var(--color-bg)] px-[40px] py-[18px] font-noto text-[17px] font-normal leading-none text-[var(--color-text-primary)] transition-colors hover:border-[var(--color-text-secondary)]"
        >
          查看文档
        </button>
      </div>

      {/* 像素模块条 */}
      <PixelSvg rects={PIXEL_STRIP} width={760} height={72} />

      {/* 数据统计条 */}
      <div className="flex items-center gap-[16px]">
        {STAT_CHIPS.map((chip) => (
          <div
            key={chip.label}
            className="flex items-center gap-[10px] border border-[var(--color-border-chip)] bg-[var(--color-surface)] px-[22px] py-[14px]"
          >
            <span
              className="font-vt323 text-[26px] leading-none"
              style={{ color: chip.valueColor }}
            >
              {chip.value}
            </span>
            <span className="font-noto text-[13px] leading-none text-[var(--color-text-secondary)]">
              {chip.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
