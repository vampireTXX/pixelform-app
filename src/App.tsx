import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Footer } from './components/Footer';

/** 设计稿原始画布宽度 */
const DESIGN_WIDTH = 1440;

/**
 * 1440px 原画布 + 等比缩放容器
 * - 视口宽于 1440 时按原尺寸居中展示
 * - 视口窄于 1440 时整体等比缩小（transform-origin: top left），
 *   外层容器按缩放后的尺寸占位，保证纵向滚动正确
 */
export default function App() {
  const contentRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [contentHeight, setContentHeight] = useState<number | null>(null);

  useEffect(() => {
    const update = () => setScale(Math.min(1, window.innerWidth / DESIGN_WIDTH));
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  useLayoutEffect(() => {
    const el = contentRef.current;
    if (!el) return;
    const measure = () => setContentHeight(el.scrollHeight);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="flex min-h-full justify-center bg-[var(--color-bg)]">
      <div
        style={{
          width: DESIGN_WIDTH * scale,
          height: contentHeight !== null ? contentHeight * scale : undefined,
        }}
      >
        <div
          ref={contentRef}
          className="w-[1440px] origin-top-left"
          style={{ transform: `scale(${scale})` }}
        >
          <div className="flex w-full flex-col bg-[var(--color-bg)]">
            <Header />
            {/* 头部分隔线 */}
            <div className="h-px w-full bg-[var(--color-divider)]" />
            <Hero />
            <Footer />
          </div>
        </div>
      </div>
    </div>
  );
}
