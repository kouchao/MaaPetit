/**
 * 主题皮肤（Theme Skin）类型定义
 *
 * 现有「模式主题 + 强调色」只能调整颜色令牌；皮肤在此之上额外接管组件形态：
 * 光标、按钮、开关、输入框、卡片、滚动条等，每个组件槽位可放 CSS 规则、
 * 形状令牌与外部资源（由 `@/themes/skins/assets/<id>/` 打包提供）。
 */

/** 支持的语言键，与 AccentTheme.label 保持一致 */
export type SkinLabel = {
  'zh-CN': string;
  'zh-TW'?: string;
  'en-US': string;
  'ja-JP'?: string;
  'ko-KR'?: string;
  'vi-VN'?: string;
};

/** 皮肤可插拔的组件槽位 */
export type SkinComponentSlot =
  | 'cursor'
  | 'button'
  | 'switch'
  | 'input'
  | 'card'
  | 'scrollbar'
  | 'tab'
  | 'checkbox';

/** 单个组件槽位的皮肤覆盖 */
export interface SkinComponentSpec {
  /** 组件级 CSS 规则（放在根选择器作用域内，覆盖 maapetit.css 对应组件变量/样式） */
  css?: string;
  /** CSS 自定义属性令牌，写入 `html[data-skin]`，可被 CSS 变量引用 */
  vars?: Record<string, string>;
  /** 需要按需从 assets 加载的资源（键 -> 相对 assets 目录的文件名） */
  assets?: string[];
}

/** 完整皮肤定义 */
export interface ThemeSkin {
  /** 唯一 id，同时写入 `html[data-skin="<id>"]`，也是默认资源目录名 */
  id: string;
  label: SkinLabel;
  /** 皮肤设计来源版本（仅用于展示） */
  version?: string;
  /** 该皮肤是否自带完整配色（true 时忽略模式主题，仅使用 skin 自身令牌） */
  fullTheme?: boolean;
  /** 按亮/暗模式区分的组件级配置（缺省回退到 default） */
  dark?: SkinComponentSpec;
  /**
   * 全部组件覆盖。key 为槽位，值为规则。
   * 旧式写法：直接写 `components: { button: { css: '...' } }`;
   * 也可按模式分层：`components: { light: {...}, dark: {...} }`。
   */
  components: Partial<Record<SkinComponentSlot, SkinComponentSpec>> | {
    light?: Partial<Record<SkinComponentSlot, SkinComponentSpec>>;
    dark?: Partial<Record<SkinComponentSlot, SkinComponentSpec>>;
  };
  /** 皮肤资源目录中的资源引用前缀，默认 `@/themes/skins/assets/<id>/` */
  assetsBase?: string;
}

/** 皮肤候选（用于设置页展示） */
export interface SkinInfo {
  id: string;
  label: string;
  version?: string;
  isActive: boolean;
}
