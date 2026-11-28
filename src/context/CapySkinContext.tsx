import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import type { CapyCostume } from '../components/mascots/capyTypes';
import {
  createInitialRotationState,
  rotateSlots,
  TRAIL_UNIT_SLOTS,
  type CapyRotationState,
  type CapySlot,
} from '../services/capyRotation';
import type { AppView } from '../types/domain';

interface CapySkinContextValue {
  slots: Record<CapySlot, CapyCostume>;
  getSlotSkin: (slot: CapySlot) => CapyCostume;
  rotateSlot: (slot: CapySlot) => void;
  rotateMany: (slots: readonly CapySlot[]) => void;
  rotateForView: (view: AppView) => void;
}

const CapySkinContext = createContext<CapySkinContextValue | null>(null);

const FALLBACK_STATE = createInitialRotationState(() => 0.42);

export function CapySkinProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<CapyRotationState>(() => createInitialRotationState());

  const rotateMany = useCallback((targetSlots: readonly CapySlot[]) => {
    setState((prev) => rotateSlots(prev, targetSlots));
  }, []);

  const rotateSlot = useCallback((slot: CapySlot) => {
    setState((prev) => rotateSlots(prev, [slot]));
  }, []);

  const rotateForView = useCallback((view: AppView) => {
    setState((prev) => {
      switch (view) {
        case 'inicio':
          return rotateSlots(prev, ['brand', 'sidebar', ...TRAIL_UNIT_SLOTS]);
        case 'estudo':
          return rotateSlots(prev, ['brand', 'study-hint', 'study-feedback', 'study-empty']);
        case 'simulado':
          return rotateSlots(prev, ['brand', 'simulator', 'study-feedback']);
        case 'flashcards':
          return rotateSlots(prev, ['brand', 'flashcards']);
        case 'catalogo':
          return rotateSlots(prev, ['brand', 'catalog']);
        case 'extensao':
          return rotateSlots(prev, ['brand', 'about']);
        default:
          return rotateSlots(prev, ['brand']);
      }
    });
  }, []);

  const getSlotSkin = useCallback((slot: CapySlot) => state.slots[slot], [state.slots]);

  const value = useMemo<CapySkinContextValue>(
    () => ({
      slots: state.slots,
      getSlotSkin,
      rotateSlot,
      rotateMany,
      rotateForView,
    }),
    [state.slots, getSlotSkin, rotateSlot, rotateMany, rotateForView],
  );

  return <CapySkinContext.Provider value={value}>{children}</CapySkinContext.Provider>;
}

export function useCapySkins(): CapySkinContextValue {
  const ctx = useContext(CapySkinContext);
  if (!ctx) {
    return {
      slots: FALLBACK_STATE.slots,
      getSlotSkin: (slot) => FALLBACK_STATE.slots[slot],
      rotateSlot: () => undefined,
      rotateMany: () => undefined,
      rotateForView: () => undefined,
    };
  }
  return ctx;
}
