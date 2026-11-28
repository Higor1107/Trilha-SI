import { CAPY_SKIN_IDS, type CapyCostume } from '../components/mascots/capyTypes';

export type CapySlot =
  | 'brand'
  | 'sidebar'
  | 'unit-0'
  | 'unit-1'
  | 'unit-2'
  | 'unit-3'
  | 'unit-4'
  | 'unit-5'
  | 'unit-6'
  | 'study-hint'
  | 'study-feedback'
  | 'study-empty'
  | 'simulator'
  | 'flashcards'
  | 'catalog'
  | 'about';

export const TRAIL_UNIT_SLOTS: CapySlot[] = [
  'unit-0',
  'unit-1',
  'unit-2',
  'unit-3',
  'unit-4',
  'unit-5',
  'unit-6',
];

export interface CapyRotationState {
  deck: CapyCostume[];
  cursor: number;
  slots: Record<CapySlot, CapyCostume>;
}

/**
 * Embaralhamento Fisher-Yates puro para criar uma fila equilibrada de skins
 * sem repetir o mesmo cosplay antes de percorrer o catálogo completo.
 */
export function shuffleSkins(
  items: readonly CapyCostume[] = CAPY_SKIN_IDS,
  rng: () => number = Math.random,
): CapyCostume[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Retira `count` skins distintas da fila embaralhada, reembaralhando automaticamente
 * quando chega ao fim e evitando colisões com `avoid`.
 */
export function drawSkins(
  state: Pick<CapyRotationState, 'deck' | 'cursor'>,
  count: number,
  avoid: ReadonlySet<CapyCostume> = new Set(),
  rng: () => number = Math.random,
): { picked: CapyCostume[]; deck: CapyCostume[]; cursor: number } {
  let deck = state.deck.length > 0 ? [...state.deck] : shuffleSkins(CAPY_SKIN_IDS, rng);
  let cursor = state.cursor;
  const picked: CapyCostume[] = [];
  const taken = new Set<CapyCostume>(avoid);

  let guard = 0;
  const maxAttempts = CAPY_SKIN_IDS.length * 4;

  while (picked.length < count && guard < maxAttempts) {
    guard += 1;
    if (cursor >= deck.length) {
      deck = shuffleSkins(CAPY_SKIN_IDS, rng);
      cursor = 0;
    }
    const candidate = deck[cursor];
    cursor += 1;

    if (!taken.has(candidate)) {
      picked.push(candidate);
      taken.add(candidate);
    }
  }

  // Fallback defensivo caso `avoid` bloqueie quase tudo
  while (picked.length < count) {
    if (cursor >= deck.length) {
      deck = shuffleSkins(CAPY_SKIN_IDS, rng);
      cursor = 0;
    }
    picked.push(deck[cursor]);
    cursor += 1;
  }

  return { picked, deck, cursor };
}

const ALL_SLOTS: CapySlot[] = [
  'brand',
  'sidebar',
  ...TRAIL_UNIT_SLOTS,
  'study-hint',
  'study-feedback',
  'study-empty',
  'simulator',
  'flashcards',
  'catalog',
  'about',
];

/**
 * Cria o estado inicial do revezamento ao abrir a aplicação.
 * Cada abertura gera um sorteio novo garantindo skins distintas em todos os slots ativos.
 */
export function createInitialRotationState(rng: () => number = Math.random): CapyRotationState {
  const initialDeck = shuffleSkins(CAPY_SKIN_IDS, rng);
  const { picked, deck, cursor } = drawSkins({ deck: initialDeck, cursor: 0 }, ALL_SLOTS.length, new Set(), rng);

  const slots = {} as Record<CapySlot, CapyCostume>;
  ALL_SLOTS.forEach((slot, idx) => {
    slots[slot] = picked[idx];
  });

  return { deck, cursor, slots };
}

/**
 * Avança e reveza uma lista específica de slots para skins inéditas da fila,
 * garantindo que nenhum dos slots revezados repita sua skin anterior nem colida entre si.
 */
export function rotateSlots(
  state: CapyRotationState,
  targetSlots: readonly CapySlot[],
  rng: () => number = Math.random,
): CapyRotationState {
  if (targetSlots.length === 0) return state;

  const avoid = new Set<CapyCostume>(targetSlots.map((slot) => state.slots[slot]));
  const { picked, deck, cursor } = drawSkins(state, targetSlots.length, avoid, rng);

  const nextSlots: Record<CapySlot, CapyCostume> = { ...state.slots };
  targetSlots.forEach((slot, idx) => {
    nextSlots[slot] = picked[idx];
  });

  return { deck, cursor, slots: nextSlots };
}
