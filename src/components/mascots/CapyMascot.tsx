import {
  ALL_CAPY_SKINS,
  CAPY_SKIN_IDS,
  CAPY_SKINS_BY_ID,
  COSTUME_LABELS,
  type CapyCostume,
  type CapyMood,
} from './capyTypes';
import { getSkinLayers } from './skins';

export {
  ALL_CAPY_SKINS,
  CAPY_SKIN_IDS,
  CAPY_SKINS_BY_ID,
  COSTUME_LABELS,
  type CapyCostume,
  type CapyMood,
};

interface CapyMascotProps {
  costume?: CapyCostume;
  mood?: CapyMood;
  size?: number;
  className?: string;
  animate?: boolean;
}

/**
 * Capy — Mascote oficial do Trilha SI (capivara minimalista com 55 cosplays
 * rotativos de animes, jogos, séries e quadrinhos).
 */
export function CapyMascot({
  costume = 'classic',
  mood = 'idle',
  size = 88,
  className = '',
  animate = true,
}: CapyMascotProps) {
  const meta = CAPY_SKINS_BY_ID[costume] ?? CAPY_SKINS_BY_ID.classic;
  const palette = meta.palette ?? {};
  const layers = getSkinLayers(costume, mood, animate);

  const animClass = !animate
    ? ''
    : mood === 'celebrating'
      ? 'animate-mascot-celebrate'
      : 'animate-mascot-float';

  const headClass = animate && mood === 'thinking' ? 'capy-head-thinking' : '';

  const bodyFill = palette.body ?? '#A47551';
  const bellyFill = palette.belly ?? '#C69C78';
  const headFill = palette.head ?? '#B3825B';
  const muzzleFill = palette.muzzle ?? '#9A6B47';
  const earFill = palette.ear ?? '#8D6040';
  const earInnerFill = palette.earInner ?? '#D9B391';
  const pawFill = palette.paw ?? '#8D6040';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      shapeRendering="geometricPrecision"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 select-none ${animClass} ${className}`}
      role="img"
      aria-label={`${meta.label} (${mood})`}
    >
      {/* Sombra de apoio suave */}
      <ellipse cx="60" cy="112" rx="30" ry="4.2" className="fill-slate-900/10 dark:fill-black/35" />

      {/* Camada traseira do cosplay (capas, espadas, espinhos, caudas) */}
      {layers.back}

      {/* Corpo base da capivara */}
      <path
        d="M32 76 C32 66, 88 66, 88 76 L90 100 C90 106, 84 109, 77 109 L43 109 C36 109, 30 106, 30 100 Z"
        fill={bodyFill}
      />
      <ellipse cx="60" cy="92" rx="18" ry="14" fill={bellyFill} />

      {/* Roupa / armadura do corpo */}
      {layers.body}

      {/* Patinhas (erguidas na comemoração ou personalizadas pela skin) */}
      {mood === 'celebrating' ? (
        <g>
          <rect
            x="21"
            y="71"
            width="11"
            height="19"
            rx="5.5"
            transform="rotate(-24 21 71)"
            fill={pawFill}
          />
          <rect
            x="88"
            y="66"
            width="11"
            height="19"
            rx="5.5"
            transform="rotate(24 88 66)"
            fill={pawFill}
          />
          <path
            className={animate ? 'capy-sparkle' : ''}
            d="M17 30 L19.5 25 L22 30 L27 32.5 L22 35 L19.5 40 L17 35 L12 32.5 Z"
            fill="#1E9E5A"
          />
        </g>
      ) : layers.paws ? (
        layers.paws
      ) : (
        <g>
          <rect x="31" y="87" width="10" height="16" rx="5" fill={pawFill} />
          <rect x="79" y="87" width="10" height="16" rx="5" fill={pawFill} />
        </g>
      )}

      {/* Cabeça da capivara + cabelos, capacetes, bonés e acessórios faciais */}
      <g className={headClass}>
        {!meta.hideDefaultEars && (
          <>
            <g className={animate ? 'capy-ear-left' : ''}>
              <ellipse cx="31" cy="36" rx="7.5" ry="8.5" transform="rotate(-18 31 36)" fill={earFill} />
              <ellipse cx="32" cy="37" rx="3.8" ry="4.8" transform="rotate(-18 32 37)" fill={earInnerFill} />
            </g>
            <g className={animate ? 'capy-ear-right' : ''}>
              <ellipse cx="89" cy="36" rx="7.5" ry="8.5" transform="rotate(18 89 36)" fill={earFill} />
              <ellipse cx="88" cy="37" rx="3.8" ry="4.8" transform="rotate(18 88 37)" fill={earInnerFill} />
            </g>
          </>
        )}

        {/* Silhueta arredondada da cabeça e focinho */}
        <rect x="24" y="29" width="72" height="48" rx="22" fill={headFill} />
        <rect x="37" y="49" width="46" height="27" rx="13.5" fill={muzzleFill} />

        {!meta.hideCheeks && (
          <>
            <ellipse cx="33" cy="57" rx="4.5" ry="2.6" fill="#E07A5F" opacity="0.35" />
            <ellipse cx="87" cy="57" rx="4.5" ry="2.6" fill="#E07A5F" opacity="0.35" />
          </>
        )}

        {/* Cabelo, boné, capuz ou elmo da fantasia */}
        {layers.head}

        {/* Olhos padrão (ocultos em capacetes/máscaras fechadas) */}
        {!meta.hideDefaultEyes &&
          (mood === 'celebrating' ? (
            <g stroke="#1E293B" strokeWidth="2.8" strokeLinecap="round" fill="none">
              <path d="M38 47 Q43 42 48 47" />
              <path d="M72 47 Q77 42 82 47" />
            </g>
          ) : (
            <g className={animate ? 'capy-eyes' : ''}>
              <circle cx="43" cy={mood === 'thinking' ? 45.5 : 47} r="3.4" fill="#1E293B" />
              <circle cx="77" cy={mood === 'thinking' ? 45.5 : 47} r="3.4" fill="#1E293B" />
              <circle
                cx="44.2"
                cy={mood === 'thinking' ? 44.3 : 45.8}
                r="1.15"
                fill="#FFFFFF"
              />
              <circle
                cx="78.2"
                cy={mood === 'thinking' ? 44.3 : 45.8}
                r="1.15"
                fill="#FFFFFF"
              />
            </g>
          ))}

        {/* Sobrancelhas gentis no modo encouraging */}
        {mood === 'encouraging' && !meta.hideDefaultEyes && (
          <g stroke="#5C3A21" strokeWidth="1.8" strokeLinecap="round">
            <path d="M38 40 L47 41.5" />
            <path d="M82 40 L73 41.5" />
          </g>
        )}

        {/* Óculos, máscaras, olhos especiais, cicatrizes e bigodes da fantasia */}
        {layers.face}

        {/* Narinas e boquinha clássica da capivara */}
        {!meta.hideDefaultNostrils && (
          <>
            <ellipse cx="54" cy="57.5" rx="2.3" ry="1.6" fill="#3E2723" />
            <ellipse cx="66" cy="57.5" rx="2.3" ry="1.6" fill="#3E2723" />
          </>
        )}

        {!meta.hideDefaultMouth && (
          <g stroke="#3E2723" strokeWidth="2" strokeLinecap="round" fill="none">
            <line x1="60" y1="59" x2="60" y2="65.5" />
            {mood === 'encouraging' ? (
              <path d="M55 67.5 Q60 65.5 65 67.5" />
            ) : (
              <path d="M54 66 Q60 69.5 66 66" />
            )}
          </g>
        )}
      </g>
    </svg>
  );
}
