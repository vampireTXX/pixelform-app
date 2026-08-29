import type { PixelRect } from '../data';

interface PixelSvgProps {
  rects: PixelRect[];
  width: number;
  height: number;
  className?: string;
  ariaHidden?: boolean;
}

/** 像素矩形组 → 内联 SVG（逐格还原设计稿矩形坐标） */
export function PixelSvg({ rects, width, height, className, ariaHidden = true }: PixelSvgProps) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      role={ariaHidden ? undefined : 'img'}
      aria-hidden={ariaHidden}
      focusable="false"
    >
      {rects.map((r, i) => (
        <rect
          key={i}
          x={r.x}
          y={r.y}
          width={r.w}
          height={r.h}
          fill={r.color}
          fillOpacity={r.opacity ?? 1}
        />
      ))}
    </svg>
  );
}
