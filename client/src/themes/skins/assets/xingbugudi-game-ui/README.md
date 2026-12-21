# 星布谷地游戏 UI 皮肤素材

将皮肤素材放在本目录，然后在 `../presets/xingbugudi-game-ui.ts` 的 `components` 中用
Vite 可解析的相对路径引用（例如 `url(./xingbugudi-game-ui/btn.png)` 写在对应槽位的 `css` 中），
或在 `assets` 字段登记文件名后通过 `var(--skin-xbg-xxx)` 变量统一引用。

建议素材清单：

- `cursor-default.svg` / `cursor-pointer.svg` / `cursor-grab.svg`：自定义鼠标指针（SVG 或 32×32 PNG，注意热点）
- `btn-bg.png`、`btn-primary-bg.png`、`btn-border.png`：按钮九宫格/纹理
- `switch-on.png`、`switch-off.png`、`switch-thumb.png`：开关轨道与滑块
- `input-bg.png`、`input-border.png`：输入框
- `card-bg.png`、`card-border.png`：卡片
- `scrollbar-thumb.png`：滚动条

所有文件放在本目录后 Vite 会自动哈希打包进前端产物。
