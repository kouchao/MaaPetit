/**
 * 内置主题皮肤注册表
 *
 * 新增皮肤：在 `./presets/<id>.ts` 中定义 ThemeSkin，然后在此处 import 并加入 BUILTIN_SKINS。
 * 每个皮肤可自带 `./assets/<id>/` 下的图片/光标/SVG 资源，通过 CSS 变量或 css 文本引用。
 */

import type { ThemeSkin, SkinInfo } from './types';
import xingbugudiGameUi from './presets/xingbugudi-game-ui';
import { resolveLanguagePreference, type LanguagePreference } from '@/i18n';

/** 内置皮肤；不选皮肤时回退到默认（纯强调色） */
export const BUILTIN_SKINS: ThemeSkin[] = [xingbugudiGameUi];

/** 皮肤默认 id */
export const DEFAULT_SKIN_ID = 'default';

/** 是否已知皮肤 id（含 default） */
export function isKnownSkinId(id: string | undefined): id is string {
  if (!id) return false;
  if (id === DEFAULT_SKIN_ID) return true;
  return BUILTIN_SKINS.some((skin) => skin.id === id);
}

/** 解析皮肤为当前语言展示名 */
export function resolveSkinLabel(skin: ThemeSkin, lang: string): string {
  const langKey = resolveLanguagePreference(lang as LanguagePreference) as keyof ThemeSkin['label'];
  return skin.label[langKey] || skin.label['en-US'] || skin.id;
}

/** 获取皮肤定义 */
export function getSkin(id: string | undefined): ThemeSkin | undefined {
  return BUILTIN_SKINS.find((skin) => skin.id === id);
}

/** 皮肤列表（供设置页渲染选择项，首项为默认不使用皮肤） */
export function getSkinInfoList(
  lang: string,
  defaultLabel: string,
  activeId?: string,
): SkinInfo[] {
  const list: SkinInfo[] = [
    { id: DEFAULT_SKIN_ID, label: defaultLabel, isActive: !activeId || activeId === DEFAULT_SKIN_ID },
  ];
  for (const skin of BUILTIN_SKINS) {
    list.push({
      id: skin.id,
      label: resolveSkinLabel(skin, lang),
      version: skin.version,
      isActive: activeId === skin.id,
    });
  }
  return list;
}

export type { ThemeSkin, SkinInfo, SkinComponentSpec, SkinComponentSlot, SkinLabel } from './types';
