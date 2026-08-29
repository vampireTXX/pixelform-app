# 像素格子 PIXELFORM

一个像素颗粒模块化的视觉系暗色风网站 —— React + TypeScript + Tailwind CSS 实现。

## 技术栈

- **Vite** 6 + **React** 18 + **TypeScript** 5.6
- **Tailwind CSS** v4（任意值类直接映射设计稿像素值）
- 内联 SVG 还原所有像素装饰，无图片资源依赖

## 快速开始

```bash
# 安装依赖
npm install

# 启动本地开发
npm run dev

# 构建生产产物到 dist/
npm run build

# 本地预览构建产物
npm run preview
```

开发服务器默认地址：http://localhost:5173

## 项目结构

```
pixelform-app/
├── index.html                 # 入口（Google Fonts：Noto Sans SC / Press Start 2P / VT323 / Silkscreen）
├── package.json
├── vite.config.ts
├── tsconfig.json
└── src/
    ├── App.tsx                # 1440px 原画布 + 等比缩放容器
    ├── main.tsx               # React 入口
    ├── index.css              # 设计令牌 CSS 变量 + 字体工具类
    ├── data.ts                # 全部像素矩形坐标数据（逐格取自设计稿）
    └── components/
        ├── Header.tsx         # 导航栏 + 像素 Logo + CTA
        ├── Hero.tsx           # 主视觉区
        ├── Footer.tsx         # 页脚
        └── PixelSvg.tsx       # 像素矩形组 → 内联 SVG 渲染器
```

## 设计令牌

| 角色 | 颜色 | Hex |
|---|---|---|
| 画布底色 | 深黑 | `#0A0A0A` |
| 主强调 | 荧光绿 | `#00FF88` |
| 副强调 | 热粉 | `#FF3366` |
| 辅助强调 | 明黄 | `#FFD400` |
| 主文本 | 浅灰白 | `#F2F2F0` |
| 次文本 | 灰 | `#8A8F98` |

字体：Noto Sans SC（中文正文 / 大标题） · Press Start 2P（英文像素标语） · VT323（统计数字） · Silkscreen（标签）

## 画布策略

- 设计稿基准宽度：1440px
- 视口宽于 1440：内容居中显示
- 视口窄于 1440：整体等比缩放（`transform: scale()` + `ResizeObserver` 计算占位高度），纵向滚动正常

## 设计稿来源

原始 Ardot 设计稿：[像素颗粒模块化视觉网站](https://ardot.tencent.com/file/720049711416842)

---

© 2026 PIXELFORM 像素格子
