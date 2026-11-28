import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import {
  ALL_CAPY_SKINS,
  CAPY_SKIN_IDS,
  CapyMascot,
} from '../components/mascots/CapyMascot';
import {
  createInitialRotationState,
  drawSkins,
  rotateSlots,
  TRAIL_UNIT_SLOTS,
} from '../services/capyRotation';

describe('Catálogo das 45 skins da Capy e motor de revezamento', () => {
  it('registra todas as 45 skins únicas (8 originais + 37 novos cosplays) com rótulos em pt-BR', () => {
    expect(ALL_CAPY_SKINS).toHaveLength(45);
    expect(new Set(CAPY_SKIN_IDS).size).toBe(45);

    for (const skin of ALL_CAPY_SKINS) {
      expect(skin.label.startsWith('Capy ')).toBe(true);
      expect(skin.series.length).toBeGreaterThan(0);
    }
  });

  it('renderiza todas as 45 skins em SVG válido sem erros', () => {
    for (const skin of ALL_CAPY_SKINS) {
      const { container, unmount } = render(
        <CapyMascot costume={skin.id} mood="idle" size={80} animate={false} />,
      );
      const svg = container.querySelector('svg');
      expect(svg).not.toBeNull();
      expect(svg?.getAttribute('aria-label')).toContain(skin.label);
      unmount();
    }
  });

  it('percorre todas as 45 skins na fila embaralhada sem repetir dentro de um ciclo', () => {
    let seed = 7;
    const deterministicRng = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    const { picked } = drawSkins({ deck: [], cursor: 0 }, 45, new Set(), deterministicRng);
    expect(picked).toHaveLength(45);
    expect(new Set(picked).size).toBe(45);
  });

  it('atribui 7 skins distintas às unidades da trilha e reveza todas ao navegar', () => {
    const initial = createInitialRotationState();
    const initialTrail = TRAIL_UNIT_SLOTS.map((slot) => initial.slots[slot]);
    expect(new Set(initialTrail).size).toBe(7);

    const rotated = rotateSlots(initial, TRAIL_UNIT_SLOTS);
    const nextTrail = TRAIL_UNIT_SLOTS.map((slot) => rotated.slots[slot]);
    expect(new Set(nextTrail).size).toBe(7);
    // Nenhuma unidade repete imediatamente sua skin anterior
    for (let i = 0; i < TRAIL_UNIT_SLOTS.length; i += 1) {
      expect(nextTrail[i]).not.toBe(initialTrail[i]);
    }
  });
});
