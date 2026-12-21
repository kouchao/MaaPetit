/**
 * 主题皮肤：星布谷地游戏 UI
 *
 * 这是一个「完整主题」：不仅覆盖配色，还为光标、按钮、开关、输入框、卡片、
 * 滚动条、标签页、复选框提供独立的形状/纹理/资源样式。
 *
 * 素材提供后放置位置：
 *   client/src/themes/skins/assets/xingbugudi-game-ui/
 * 并在下方 `assets` 中登记文件名；CSS 可通过 `var(--skin-xbg-*) ` 或
 * `url(@/themes/skins/assets/xingbugudi-game-ui/<file>)` 引用（Vite 会解析为构建产物）。
 */

import type { ThemeSkin } from '../types';

const xingbugudiGameUi: ThemeSkin = {
  id: 'xingbugudi-game-ui',
  label: {
    'zh-CN': '星布谷地游戏 UI',
    'zh-TW': '星布谷地遊戲 UI',
    'en-US': 'Xingbugudi Game UI',
    'ja-JP': '星布谷地ゲームUI',
    'ko-KR': '싱부구디 게임 UI',
    'vi-VN': 'Giao diện game Xingbugudi',
  },
  version: '0.1.0',
  fullTheme: true,
  components: {
    cursor: {
      vars: {
        // 星布谷地游戏风格光标（24x28 PNG，热点 0 0）；素材到位后可替换此 data URL
        '--mp-cursor-xbg': 'url(data:image/png;base64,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) 0 0, default',
      },
      css: `
html[data-skin="xingbugudi-game-ui"],
html[data-skin="xingbugudi-game-ui"] body,
html[data-skin="xingbugudi-game-ui"] body *,
html[data-skin="xingbugudi-game-ui"] body *::before,
html[data-skin="xingbugudi-game-ui"] body *::after {
  cursor: var(--mp-cursor-xbg) !important;
}
html[data-skin="xingbugudi-game-ui"] body :is(input:not([type="checkbox"]):not([type="radio"]):not([type="range"]), textarea, [contenteditable="true"]) {
  cursor: text !important;
}
html[data-skin="xingbugudi-game-ui"] body :is(:disabled, [aria-disabled="true"]) {
  cursor: not-allowed !important;
}
`,
    },
    button: {
      vars: {
        // 按钮背景图（星布谷地游戏 UI 按钮切图）；空值时回退 none
        '--skin-xbg-btn-image': 'url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAApgAAACoCAYAAABE1J5NAAAACXBIWXMAAAsTAAALEwEAmpwYAAAFyWlUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4gPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iQWRvYmUgWE1QIENvcmUgOS4xLWMwMDEgNzkuMTQ2Mjg5OSwgMjAyMy8wNi8yNS0yMDowMTo1NSAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RFdnQ9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZUV2ZW50IyIgeG1sbnM6ZGM9Imh0dHA6Ly9wdXJsLm9yZy9kYy9lbGVtZW50cy8xLjEvIiB4bWxuczpwaG90b3Nob3A9Imh0dHA6Ly9ucy5hZG9iZS5jb20vcGhvdG9zaG9wLzEuMC8iIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIDI1LjEgKFdpbmRvd3MpIiB4bXA6Q3JlYXRlRGF0ZT0iMjAyNi0wOS0xNlQxMDo0MjozNCswODowMCIgeG1wOk1ldGFkYXRhRGF0ZT0iMjAyNi0wOS0xNlQxMDo0MjozNCswODowMCIgeG1wOk1vZGlmeURhdGU9IjIwMjYtMDktMTZUMTA6NDI6MzQrMDg6MDAiIHhtcE1NOkluc3RhbmNlSUQ9InhtcC5paWQ6NWUyYjc1M2YtMTYxOS04ZTRhLWI3MDYtOTdmNjEwN2NjNDJjIiB4bXBNTTpEb2N1bWVudElEPSJhZG9iZTpkb2NpZDpwaG90b3Nob3A6NzMxZDZlYjgtZmRiZi04NjQ1LTkyYjIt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)',
        '--skin-xbg-btn-text': '#ede9d3',
      },
      css: `
html[data-skin="xingbugudi-game-ui"] .mp-btn {
  background: transparent var(--skin-xbg-btn-image) center / 100% 100% no-repeat;
  border: none;
  border-radius: 0;
  box-shadow: none;
  color: var(--skin-xbg-btn-text);
  text-shadow: none;
  /* 背景图拉伸时保留内边距，避免文字贴边 */
  min-height: 2.25rem;
}
html[data-skin="xingbugudi-game-ui"] .mp-btn:hover:not(:disabled) {
  background: transparent var(--skin-xbg-btn-image) center / 100% 100% no-repeat;
  filter: brightness(1.08);
}
html[data-skin="xingbugudi-game-ui"] .mp-btn:active:not(:disabled) {
  background: transparent var(--skin-xbg-btn-image) center / 100% 100% no-repeat;
  filter: brightness(0.92);
  transform: translateY(1px);
}
html[data-skin="xingbugudi-game-ui"] .mp-btn:disabled {
  background: transparent var(--skin-xbg-btn-image) center / 100% 100% no-repeat;
  filter: grayscale(0.4) brightness(0.85);
  opacity: 0.6;
}
html[data-skin="xingbugudi-game-ui"] .mp-btn-primary {
  background: transparent var(--skin-xbg-btn-image) center / 100% 100% no-repeat;
  border: none;
  color: var(--skin-xbg-btn-text);
  text-shadow: none;
  box-shadow: none;
}
`,
    },
    switch: {
      vars: {
        '--skin-xbg-switch-track-on': 'linear-gradient(180deg, #6fcfe0 0%, #2a8cab 100%)',
        '--skin-xbg-switch-track-off': '#c9b78f',
        '--skin-xbg-switch-thumb': 'radial-gradient(circle at 35% 30%, #ffffff 0%, #f2e2ba 70%, #d9bf85 100%)',
      },
      css: `
html[data-skin="xingbugudi-game-ui"] .mp-switch-track {
  border: 2px solid #7a5f33;
  box-shadow: inset 0 1px 3px rgb(0 0 0 / 0.3);
  border-radius: 999px;
}
html[data-skin="xingbugudi-game-ui"] .mp-switch-track.bg-cta-bg {
  background-image: var(--skin-xbg-switch-track-on);
}
html[data-skin="xingbugudi-game-ui"] .mp-switch-track.bg-switch-off {
  background-image: var(--skin-xbg-switch-track-off);
}
html[data-skin="xingbugudi-game-ui"] .mp-switch-thumb {
  background-image: var(--skin-xbg-switch-thumb);
  box-shadow: 0 1px 2px rgb(60 40 10 / 0.5), inset 0 1px 0 #fff;
}
`,
    },
    input: {
      vars: {
        '--skin-xbg-input-bg': '#fdf8ec',
        '--skin-xbg-input-border': '#9c7e4d',
        '--skin-xbg-input-radius': '12px',
      },
      css: `
html[data-skin="xingbugudi-game-ui"] .mp-input,
html[data-skin="xingbugudi-game-ui"] .mp-select-trigger {
  background: var(--skin-xbg-input-bg);
  border: 2px solid var(--skin-xbg-input-border);
  border-radius: var(--skin-xbg-input-radius);
  box-shadow: inset 0 2px 4px rgb(90 60 20 / 0.18), 0 1px 0 rgb(255 255 255 / 0.6);
  color: #3d2c12;
}
html[data-skin="xingbugudi-game-ui"] .mp-input:focus,
html[data-skin="xingbugudi-game-ui"] .mp-select-trigger:focus,
html[data-skin="xingbugudi-game-ui"] .mp-select-trigger[aria-expanded="true"] {
  border-color: #2a8cab;
  box-shadow: 0 0 0 3px rgb(42 140 171 / 0.25), inset 0 2px 4px rgb(90 60 20 / 0.12);
}
`,
    },
    card: {
      vars: {
        '--skin-xbg-card-bg': 'linear-gradient(160deg, #fffaf0 0%, #f3e6c8 100%)',
        '--skin-xbg-card-border': '#c9a86b',
        '--skin-xbg-card-radius': '16px',
        '--skin-xbg-card-shadow': 'inset 0 0 0 1px rgb(255 255 255 / 0.55), 0 6px 18px rgb(70 45 10 / 0.22)',
      },
      css: `
html[data-skin="xingbugudi-game-ui"] .mp-card,
html[data-skin="xingbugudi-game-ui"] .mp-surface {
  background: var(--skin-xbg-card-bg);
  border: 2px solid var(--skin-xbg-card-border);
  border-radius: var(--skin-xbg-card-radius);
  box-shadow: var(--skin-xbg-card-shadow);
  color: #3d2c12;
}
html[data-skin="xingbugudi-game-ui"] .mp-card-head {
  border-bottom-color: #d8bf8c;
}
html[data-skin="xingbugudi-game-ui"] .mp-set-row {
  border-bottom-color: #e2cfa4;
}
`,
    },
    scrollbar: {
      css: `
html[data-skin="xingbugudi-game-ui"] ::-webkit-scrollbar-thumb {
  background: #b08a4e;
  border-radius: 6px;
  border: 1px solid #7a5f33;
}
html[data-skin="xingbugudi-game-ui"] ::-webkit-scrollbar-thumb:hover {
  background: #c9a568;
}
`,
    },
    tab: {
      vars: {
        '--skin-xbg-tab-active-bg': 'linear-gradient(180deg, #ffffff 0%, #f6e7c4 100%)',
      },
      css: `
html[data-skin="xingbugudi-game-ui"] .mp-tab.active {
  border-bottom-width: 3px;
  font-weight: 700;
}
html[data-skin="xingbugudi-game-ui"] .mp-segmented {
  border: 2px solid #c9a86b;
  border-radius: 12px;
  background: #f3e6c8;
}
html[data-skin="xingbugudi-game-ui"] .mp-segmented .mp-seg-item.active,
html[data-skin="xingbugudi-game-ui"] .mp-segmented .mp-segmented-item.active {
  background: var(--skin-xbg-tab-active-bg);
  border-radius: 8px;
  box-shadow: 0 1px 2px rgb(80 55 15 / 0.25);
}
`,
    },
    checkbox: {
      css: `
html[data-skin="xingbugudi-game-ui"] .mp-checkbox-checked {
  border-radius: 4px;
  box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.45), 0 1px 0 rgb(0 50 70 / 0.4);
}
`,
    },
  },
};

export default xingbugudiGameUi;
