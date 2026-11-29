import type { CapyCostume, CapyMood } from '../capyTypes';
import { ANIME_JOJO_SKINS } from './animeJojo';
import { ANIME_JUJUTSU_SKINS } from './animeJujutsu';
import { ANIME_LEGENDS_SKINS } from './animeLegends';
import { ANIME_SEINEN_SKINS } from './animeSeinen';
import { ANIME_SHONEN_SKINS } from './animeShonen';
import { COMICS_HEROES_SKINS } from './comicsHeroes';
import { ORIGINAL_SKINS, type SkinLayers, type SkinRenderer } from './originals';

const SKIN_RENDERERS: Record<CapyCostume, SkinRenderer> = {
  ...ORIGINAL_SKINS,
  ...ANIME_SHONEN_SKINS,
  ...ANIME_LEGENDS_SKINS,
  ...ANIME_JUJUTSU_SKINS,
  ...ANIME_JOJO_SKINS,
  ...ANIME_SEINEN_SKINS,
  ...COMICS_HEROES_SKINS,
} as Record<CapyCostume, SkinRenderer>;

export function getSkinLayers(
  costume: CapyCostume,
  mood: CapyMood,
  animate: boolean,
): SkinLayers {
  const renderer = SKIN_RENDERERS[costume] ?? SKIN_RENDERERS.classic;
  return renderer(mood, animate);
}
