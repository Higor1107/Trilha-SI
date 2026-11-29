import type { ReactNode } from 'react';
import type { CapyCostume, CapyMood } from '../capyTypes';

export interface SkinLayers {
  back?: ReactNode;
  body?: ReactNode;
  paws?: ReactNode;
  head?: ReactNode;
  face?: ReactNode;
}

export type SkinRenderer = (mood: CapyMood, animate: boolean) => SkinLayers;

export const ORIGINAL_SKINS: Partial<Record<CapyCostume, SkinRenderer>> = {
  classic: () => ({
    body: (
      <g>
        <rect x="35" y="72" width="50" height="10" rx="5" fill="#1D4ED8" />
        <path d="M68 80 L78 80 L80 94 L69 92 Z" fill="#1E40AF" />
      </g>
    ),
    head: (
      <g>
        <circle cx="60" cy="23" r="7.5" fill="#F97316" />
        <ellipse
          cx="64"
          cy="15.5"
          rx="4"
          ry="2.2"
          transform="rotate(-20 64 15.5)"
          fill="#1E9E5A"
        />
      </g>
    ),
  }),

  mario: () => ({
    body: (
      <g>
        <path d="M32 76 C32 69, 88 69, 88 76 L89 96 L31 96 Z" fill="#DC2626" />
        <path
          d="M37 86 H83 L86 106 C85 108, 80 109, 76 109 H44 C40 109, 35 108, 34 106 Z"
          fill="#1D4ED8"
        />
        <rect x="42" y="73" width="7" height="16" rx="2" fill="#1D4ED8" />
        <rect x="71" y="73" width="7" height="16" rx="2" fill="#1D4ED8" />
        <circle cx="45.5" cy="87" r="3" fill="#FACC15" />
        <circle cx="74.5" cy="87" r="3" fill="#FACC15" />
      </g>
    ),
    paws: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Mangas vermelhas da camisa + luvas brancas clássicas do Mario */}
        <rect x="26.5" y="79" width="11" height="12.5" rx="5" fill="#DC2626" stroke="#991B1B" strokeWidth="0.9" />
        <rect x="82.5" y="79" width="11" height="12.5" rx="5" fill="#DC2626" stroke="#991B1B" strokeWidth="0.9" />
        <rect x="27" y="88.5" width="10.5" height="14.5" rx="5.2" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="0.95" />
        <rect x="82.5" y="88.5" width="10.5" height="14.5" rx="5.2" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="0.95" />
        <rect x="26.5" y="88" width="11.5" height="2.8" rx="1.3" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="0.65" />
        <rect x="82" y="88" width="11.5" height="2.8" rx="1.3" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="0.65" />
      </g>
    ),
    head: (
      <g>
        <path d="M23 37 C22 43, 25 48, 29 48 C30 44, 30 40, 29 37 Z" fill="#4A2C16" />
        <path d="M97 37 C98 43, 95 48, 91 48 C90 44, 90 40, 91 37 Z" fill="#4A2C16" />
        <path d="M24 38 C26 20, 44 15, 60 15 C76 15, 94 20, 96 38 Z" fill="#DC2626" />
        <path
          d="M21 37 C38 32, 82 32, 99 37 C98 41, 82 39, 60 39 C38 39, 22 41, 21 37 Z"
          fill="#B91C1C"
        />
        <circle cx="60" cy="26" r="7.5" fill="#FFFFFF" />
        <text
          x="60"
          y="29.5"
          textAnchor="middle"
          fill="#DC2626"
          fontSize="10"
          fontFamily="Outfit, sans-serif"
          fontWeight="800"
        >
          M
        </text>
      </g>
    ),
    face: (
      <path
        d="M44 65 C48 61, 55 61, 60 64 C65 61, 72 61, 76 65 C72 69, 64 68, 60 66 C56 68, 48 69, 44 65 Z"
        fill="#3B2314"
      />
    ),
  }),

  sonic: (mood) => ({
    back: (
      <g>
        <path d="M72 23 C91 17, 108 21, 114 31 C103 37, 93 40, 82 42 Z" fill="#1D63ED" />
        <path
          d="M78 24 C92 21, 104 24, 110 30"
          stroke="#60A5FA"
          strokeWidth="1.4"
          strokeLinecap="round"
          fill="none"
        />
        <path d="M81 37 C98 36, 110 42, 115 51 C103 55, 92 56, 82 55 Z" fill="#1750C4" />
        <path d="M80 51 C94 54, 105 60, 108 69 C96 71, 87 69, 80 65 Z" fill="#123E9B" />
      </g>
    ),
    body: (
      <g>
        <path
          d="M32 76 C32 68, 88 68, 88 76 L89 100 C89 105, 84 108, 77 108 H43 C36 108, 31 105, 31 100 Z"
          fill="#1D63ED"
        />
        <ellipse cx="60" cy="89" rx="15.5" ry="12" fill="#F5D6B3" />
        <rect x="35" y="98" width="14" height="4.5" rx="2" fill="#F8FAFC" />
        <rect x="71" y="98" width="14" height="4.5" rx="2" fill="#F8FAFC" />
        <rect x="31" y="101.5" width="21" height="8" rx="4" fill="#DC2626" />
        <rect x="39.5" y="101.5" width="4.5" height="7.2" fill="#FFFFFF" />
        <rect x="32.5" y="104.2" width="3" height="3" rx="0.8" fill="#FACC15" />
        <rect x="32" y="108" width="19" height="1.8" rx="0.9" fill="#CBD5E1" />
        <rect x="68" y="101.5" width="21" height="8" rx="4" fill="#DC2626" />
        <rect x="76" y="101.5" width="4.5" height="7.2" fill="#FFFFFF" />
        <rect x="84.5" y="104.2" width="3" height="3" rx="0.8" fill="#FACC15" />
        <rect x="69" y="108" width="19" height="1.8" rx="0.9" fill="#CBD5E1" />
      </g>
    ),
    paws: (
      <g>
        <rect x="31" y="87" width="10" height="16" rx="5" fill="#F8FAFC" />
        <rect x="79" y="87" width="10" height="16" rx="5" fill="#F8FAFC" />
        <rect x="30" y="86" width="12" height="3.2" rx="1.6" fill="#E2E8F0" />
        <rect x="78" y="86" width="12" height="3.2" rx="1.6" fill="#E2E8F0" />
      </g>
    ),
    head: (
      <g>
        <path d="M30 29 L35 16 L47 24 Z" fill="#1D63ED" />
        <path d="M34 27 L36.8 20.5 L43 24.5 Z" fill="#F5D6B3" />
        <path d="M90 29 L85 16 L73 24 Z" fill="#1D63ED" />
        <path d="M86 27 L83.2 20.5 L77 24.5 Z" fill="#F5D6B3" />
        <path
          d="M24 41 C26 22, 44 17, 62 18 C80 19, 94 28, 96 42 C85 33, 71 31, 59 32 C46 31, 33 34, 24 41 Z"
          fill="#1D63ED"
        />
        <path
          d="M39 23 C51 20, 68 20, 81 25"
          stroke="#60A5FA"
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
        />
      </g>
    ),
    face:
      mood !== 'celebrating' ? (
        <g stroke="#1E293B" strokeWidth="1.9" strokeLinecap="round">
          <path d="M37 40.5 L48 42.5" />
          <path d="M83 40.5 L72 42.5" />
        </g>
      ) : null,
  }),

  dexter: () => ({
    body: (
      <g strokeLinejoin="round" strokeLinecap="round">
        <path d="M31 76 C31 68, 89 68, 89 76 L89 98 H31 Z" fill="#4A4B3E" />
        <path
          d="M31 97 H89 L89.5 103 C89.5 106.5, 84 109, 77 109 H43 C36 109, 30.5 106.5, 30.5 103 Z"
          fill="#7D8168"
        />
        <rect x="35" y="104.5" width="16" height="4.8" rx="2.4" fill="#27272A" />
        <rect x="69" y="104.5" width="16" height="4.8" rx="2.4" fill="#27272A" />
        <path d="M54 71 L60 77.5 L66 71 Z" fill="#C69C78" />
        <path d="M56.5 76 H63.5 V88.5 H56.5 Z" fill="#37382E" />
        <circle cx="60" cy="79.5" r="1.25" fill="#E5E5DC" />
        <circle cx="60" cy="83.5" r="1.25" fill="#E5E5DC" />
        <circle cx="60" cy="87" r="1.15" fill="#E5E5DC" />
      </g>
    ),
    paws: (
      <g strokeLinejoin="round" strokeLinecap="round">
        <g transform="translate(21, 82) rotate(-32)">
          <rect x="-3" y="8" width="6" height="1.8" rx="0.8" fill="#94A3B8" />
          <rect x="-1.2" y="3" width="2.4" height="5.5" fill="#CBD5E1" />
          <rect
            x="-3.6"
            y="-11"
            width="7.2"
            height="14.5"
            rx="1.6"
            fill="#F1F5F9"
            stroke="#94A3B8"
            strokeWidth="1"
          />
          <rect x="-2.5" y="-8.5" width="5" height="9.5" rx="0.8" fill="#22C55E" />
          <line x1="-1.2" y1="-7" x2="-1.2" y2="-1" stroke="#86EFAC" strokeWidth="1" />
          <rect x="-1.4" y="-13.5" width="2.8" height="2.6" rx="0.6" fill="#94A3B8" />
          <line x1="0" y1="-13.5" x2="0" y2="-19.5" stroke="#CBD5E1" strokeWidth="1.3" />
        </g>
        <rect
          x="23"
          y="81"
          width="10.5"
          height="15"
          rx="5.2"
          transform="rotate(-26 23 81)"
          fill="#18181B"
          stroke="#3F3F46"
          strokeWidth="0.9"
        />
        <rect
          x="79"
          y="87"
          width="10"
          height="16"
          rx="5"
          fill="#18181B"
          stroke="#3F3F46"
          strokeWidth="0.9"
        />
      </g>
    ),
    head: (
      <g>
        <path
          d="M25 40 C26 21, 45 16, 62 17 C79 18, 93 24, 95 40 C86 32, 77 31, 68 32 C58 34, 48 34, 39 30 C33 32, 29 35, 25 40 Z"
          fill="#6B442A"
        />
        <path
          d="M42 22 C54 19, 69 20, 81 26"
          stroke="#8A5A3B"
          strokeWidth="1.6"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M36 27 C45 31, 56 32, 66 29"
          stroke="#52321D"
          strokeWidth="1.3"
          strokeLinecap="round"
          fill="none"
        />
      </g>
    ),
  }),

  harry: (_mood, animate) => ({
    body: (
      <g>
        <path
          d="M31 76 C31 68, 89 68, 89 76 L91 103 C91 107, 85 109, 78 109 H42 C35 109, 29 107, 29 103 Z"
          fill="#1F2937"
        />
        <polygon points="52,74 68,74 60,92" fill="#F8FAFC" />
        <polygon points="58,76 62,76 61.5,89 60,91 58.5,89" fill="#991B1B" />
        <rect x="35" y="72" width="50" height="9.5" rx="4.5" fill="#991B1B" />
        <rect x="44" y="72" width="5" height="9.5" fill="#F59E0B" />
        <rect x="57" y="72" width="5" height="9.5" fill="#F59E0B" />
        <rect x="70" y="72" width="5" height="9.5" fill="#F59E0B" />
        <path d="M68 80 H78 V97 H68 Z" fill="#991B1B" />
        <rect x="68" y="84" width="10" height="3.2" fill="#F59E0B" />
        <rect x="68" y="91" width="10" height="3.2" fill="#F59E0B" />
        <line
          x1="88"
          y1="91"
          x2="105"
          y2="78"
          stroke="#78350F"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <circle cx="106" cy="77" r="2.2" fill="#F59E0B" className={animate ? 'capy-sparkle' : ''} />
      </g>
    ),
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        <path
          d="M23 42 C24 22, 41 15, 59 16 C77 16, 93 23, 97 42 L91 35 L85 40 L77 30 L68 37 L59 27 L49 36 L40 29 L31 38 Z"
          fill="#18181B"
          stroke="#3F3F46"
          strokeWidth="0.9"
        />
        <path d="M37 22 C49 18, 66 18, 79 24" stroke="#3F3F46" strokeWidth="1.5" fill="none" />
        <path d="M68 33.5 L65.5 37.8 L68.5 37.8 L66 42" stroke="#F59E0B" strokeWidth="1.7" />
      </g>
    ),
    face: (
      <g stroke="#111827" strokeWidth="2.3" fill="none">
        <circle cx="43" cy="47" r="9.2" fill="#FFFFFF" fillOpacity="0.22" />
        <circle cx="77" cy="47" r="9.2" fill="#FFFFFF" fillOpacity="0.22" />
        <line x1="52.2" y1="47" x2="67.8" y2="47" />
      </g>
    ),
  }),

  raiden: (mood, animate) => ({
    back: (
      <g strokeLinejoin="round" strokeLinecap="round">
        <path d="M84 68 L111 10 L116 13 L91 71 Z" fill="#1E293B" />
        <path d="M89 69 L114 12 L116.2 13.5 L92 71 Z" fill="#E2E8F0" />
        <path
          d="M93 61 L99 53 L97 50 L105 39 L103 36 L112 21"
          stroke="#38BDF8"
          strokeWidth="1.7"
          fill="none"
          className={animate ? 'capy-sparkle' : ''}
        />
        <path d="M94 60 L99 53 L105 39 L112 21" stroke="#E0F2FE" strokeWidth="0.9" fill="none" />
        <rect
          x="80"
          y="66"
          width="14"
          height="4"
          rx="1.2"
          transform="rotate(-24 80 66)"
          fill="#1E293B"
          stroke="#64748B"
          strokeWidth="1"
        />
        <path
          d="M36 22 C23 18, 13 24, 7 34 C16 33, 21 34, 24 37 C14 39, 9 45, 8 53 C16 50, 22 49, 27 49 C18 54, 15 60, 17 67 C24 62, 29 58, 33 52 Z"
          fill="#94A3B8"
        />
        <path
          d="M37 24 C25 22, 16 27, 11 35 C19 34, 25 35, 29 38 C20 41, 15 46, 13 52 C21 49, 27 48, 31 48 Z"
          fill="#CBD5E1"
        />
        <path
          d="M88 26 C97 24, 102 31, 103 40 C98 38, 94 39, 92 43 C97 45, 99 51, 96 58 L90 48 Z"
          fill="#94A3B8"
        />
        <path d="M25 78 L18 65 L29 72 Z" fill="#1E293B" />
        <path d="M31 73 L26 63 L36 70 Z" fill="#475569" />
        <path d="M95 78 L102 65 L91 72 Z" fill="#1E293B" />
        <path d="M89 73 L94 63 L84 70 Z" fill="#475569" />
      </g>
    ),
    body: (
      <g strokeLinejoin="round" strokeLinecap="round">
        <path
          d="M28 76 C28 68, 92 68, 92 76 L91 103 C91 107, 85 109, 77 109 H43 C35 109, 29 107, 29 103 Z"
          fill="#0F172A"
          stroke="#334155"
          strokeWidth="1.1"
        />
        <g stroke="#64748B" strokeWidth="1.7" strokeLinecap="round">
          <line x1="46" y1="90.5" x2="74" y2="90.5" />
          <line x1="47.5" y1="95.2" x2="72.5" y2="95.2" />
          <line x1="49" y1="100" x2="71" y2="100" />
          <line x1="51.5" y1="104.5" x2="68.5" y2="104.5" />
        </g>
        <path d="M26 78 C28 70, 41 69, 45 76 L41 87 L27 85 Z" fill="#1E293B" />
        <path d="M29 75.5 C33.5 72.5, 39 72.5, 43 76" stroke="#CBD5E1" strokeWidth="1.3" fill="none" />
        <path d="M94 78 C92 70, 79 69, 75 76 L79 87 L93 85 Z" fill="#1E293B" />
        <path d="M91 75.5 C86.5 72.5, 81 72.5, 77 76" stroke="#CBD5E1" strokeWidth="1.3" fill="none" />
        <path d="M41 75 L56 81 L60 88 L64 81 L79 75 L77 84 L64 90 L60 95 L56 90 L43 84 Z" fill="#334155" />
        <path d="M66 83 L86 78 L88 94 L70 98 Z" fill="#475569" />
        <path d="M76 80.5 L85 78.5 L86.5 87 L78 89 Z" fill="#94A3B8" opacity="0.55" />
        <circle cx="71.5" cy="87" r="1.5" fill="#0F172A" />
        <circle cx="76" cy="91.5" r="1.4" fill="#0F172A" />
        <path d="M57 82 H63 L62 93 L60 96 L58 93 Z" fill="#CBD5E1" />
        <line x1="60" y1="84.5" x2="60" y2="92" stroke="#334155" strokeWidth="1.2" />
      </g>
    ),
    paws: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Braços cibernéticos blindados do Raiden com placas metálicas prateadas e articulações */}
        <rect x="26.5" y="82.5" width="11" height="21" rx="5" fill="#1E293B" stroke="#94A3B8" strokeWidth="1" />
        <rect x="82.5" y="82.5" width="11" height="21" rx="5" fill="#1E293B" stroke="#94A3B8" strokeWidth="1" />
        <rect x="28.2" y="86" width="7.6" height="6.5" rx="1.6" fill="#CBD5E1" stroke="#475569" strokeWidth="0.7" />
        <rect x="84.2" y="86" width="7.6" height="6.5" rx="1.6" fill="#CBD5E1" stroke="#475569" strokeWidth="0.7" />
        <line x1="28.2" y1="96" x2="35.8" y2="96" stroke="#64748B" strokeWidth="1.2" />
        <line x1="84.2" y1="96" x2="91.8" y2="96" stroke="#64748B" strokeWidth="1.2" />
      </g>
    ),
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        <path d="M23 45 L30 46 L33 62 L46 71 L43 77 L28 69 L23 55 Z" fill="#1E293B" />
        <path d="M97 45 L90 46 L87 62 L74 71 L77 77 L92 69 L97 55 Z" fill="#1E293B" />
        <path d="M26 52 L29 63 L39 70" stroke="#94A3B8" strokeWidth="1.2" fill="none" />
        <path d="M94 52 L91 63 L81 70" stroke="#94A3B8" strokeWidth="1.2" fill="none" />
        <path d="M44 69 C51 72, 69 72, 76 69 L73 79 C66 81.5, 54 81.5, 47 79 Z" fill="#94A3B8" />
        <path d="M47.5 70.8 C54 73, 66 73, 72.5 70.8 L70.2 78 C64 79.8, 56 79.8, 49.8 78 Z" fill="#CBD5E1" />
        <g stroke="#1E293B" strokeWidth="1.4" strokeLinecap="round">
          <line x1="53" y1="72.8" x2="53.5" y2="77.6" />
          <line x1="57.7" y1="73.2" x2="57.9" y2="78.2" />
          <line x1="62.3" y1="73.2" x2="62.1" y2="78.2" />
          <line x1="67" y1="72.8" x2="66.5" y2="77.6" />
        </g>
        <circle cx="26.5" cy="49" r="1.6" fill="#CBD5E1" />
        <circle cx="93.5" cy="49" r="1.6" fill="#CBD5E1" />
      </g>
    ),
    face: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {mood !== 'celebrating' && (
          <>
            <circle cx="43" cy="47" r="6.8" fill="#EF4444" opacity="0.32" />
            <circle cx="43" cy="47" r="2.6" fill="#DC2626" />
            <circle cx="43" cy="47" r="1.35" fill="#FCA5A5" />
            <circle cx="44.2" cy="45.8" r="1.1" fill="#FFFFFF" />
          </>
        )}
        <path d="M36 41.5 L49 43.2" stroke="#1E293B" strokeWidth="2" />
        <path d="M36 31 L95 45 L93 54.5 L33 36.5 Z" fill="#0F172A" />
        <path d="M48 36.5 L88 47" stroke="#273549" strokeWidth="1.4" />
        <path
          d="M21 44 C15 30, 22 14, 41 10 C37 16, 42 15, 51 8 C54 14, 62 12, 71 11 C67 16, 76 16, 86 18 C95 23, 99 33, 98 46 L91 37 L84 42 L77 33 L66 39 L57 29 L46 37 L38 29 L29 39 Z"
          fill="#CBD5E1"
        />
        <path
          d="M15 35 C18 22, 29 13, 44 10 C42 17, 50 14, 59 10 C60 16, 70 15, 81 19 C90 24, 94 31, 93 39 L85 33 L77 37 L69 29 L59 36 L50 26 L39 34 L31 28 L23 36 Z"
          fill="#F1F5F9"
        />
        <path
          d="M26 24 C36 19, 48 19, 57 25 M39 17 C51 15, 65 18, 76 26 M54 15 C66 15, 78 20, 86 29"
          stroke="#FFFFFF"
          strokeWidth="1.4"
          fill="none"
          opacity="0.85"
        />
        <path
          d="M30 30 Q36 25 42 23 M45 29 Q51 24 57 21 M62 30 Q68 25 74 23"
          stroke="#94A3B8"
          strokeWidth="1.2"
          fill="none"
        />
      </g>
    ),
  }),

  neo: (_mood, animate) => ({
    back: (
      <g>
        <g fill="#22C55E" className={animate ? 'capy-sparkle' : ''}>
          <rect x="11" y="20" width="2.2" height="9" rx="1.1" opacity="0.5" />
          <rect x="11" y="33" width="2.2" height="4" rx="1.1" opacity="0.75" />
          <rect x="11" y="41" width="2.2" height="11" rx="1.1" opacity="0.3" />
          <rect x="17" y="48" width="2" height="7" rx="1" opacity="0.45" />
          <rect x="17" y="59" width="2" height="10" rx="1" opacity="0.25" />
          <rect x="106" y="18" width="2.2" height="7" rx="1.1" opacity="0.45" />
          <rect x="106" y="29" width="2.2" height="11" rx="1.1" opacity="0.75" />
          <rect x="106" y="44" width="2.2" height="5" rx="1.1" opacity="0.35" />
          <rect x="100" y="54" width="2" height="9" rx="1" opacity="0.45" />
          <rect x="100" y="67" width="2" height="5" rx="1" opacity="0.25" />
        </g>
        <path d="M27 77 L23 107 L97 107 L93 77 Z" fill="#09090B" />
      </g>
    ),
    body: (
      <g>
        <path
          d="M30 76 C30 68, 90 68, 90 76 L93 105 C93 108, 86 109, 78 109 H42 C34 109, 27 108, 27 105 Z"
          fill="#18181B"
          stroke="#3F3F46"
          strokeWidth="0.9"
        />
        <path d="M39 72 C39 67.5, 81 67.5, 81 72 L78 81 H42 Z" fill="#27272A" stroke="#3F3F46" strokeWidth="1" />
        <path d="M56 72 L60 83 L64 72 Z" fill="#09090B" />
        <line x1="60" y1="83" x2="60" y2="108" stroke="#09090B" strokeWidth="1.8" />
        <line x1="57" y1="84" x2="57" y2="107" stroke="#27272A" strokeWidth="1" />
        <circle cx="63.5" cy="88" r="1.2" fill="#52525B" />
        <circle cx="63.5" cy="94" r="1.2" fill="#52525B" />
        <circle cx="63.5" cy="100" r="1.2" fill="#52525B" />
        <line x1="36" y1="98" x2="47" y2="98" stroke="#3F3F46" strokeWidth="1.3" strokeLinecap="round" />
        <line x1="73" y1="98" x2="84" y2="98" stroke="#3F3F46" strokeWidth="1.3" strokeLinecap="round" />
      </g>
    ),
    paws: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Mangas do sobretudo preto do Neo com contorno discreto + mãos naturais */}
        <rect x="27.5" y="90" width="9.5" height="13" rx="4.7" fill="#8D6040" stroke="#6E4A2E" strokeWidth="0.7" />
        <rect x="83" y="90" width="9.5" height="13" rx="4.7" fill="#8D6040" stroke="#6E4A2E" strokeWidth="0.7" />
        <rect x="26.5" y="79" width="11.5" height="15" rx="5.2" fill="#18181B" stroke="#3F3F46" strokeWidth="0.95" />
        <rect x="82" y="79" width="11.5" height="15" rx="5.2" fill="#18181B" stroke="#3F3F46" strokeWidth="0.95" />
      </g>
    ),
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        <path
          d="M24 42 C24 21, 44 16, 61 17 C78 17, 95 23, 96 42 C91 34, 83 32, 74 33 C65 34, 57 31, 48 33 C39 34, 31 35, 24 42 Z"
          fill="#18181B"
          stroke="#3F3F46"
          strokeWidth="0.9"
        />
        <path d="M24 39 L28 38 L27 46 L24 45 Z" fill="#18181B" />
        <path d="M96 39 L92 38 L93 46 L96 45 Z" fill="#18181B" />
        <path d="M40 22 C53 19, 69 20, 82 26" stroke="#52525B" strokeWidth="1.5" fill="none" />
      </g>
    ),
    face: (
      <g>
        <line x1="24" y1="45" x2="31" y2="45.5" stroke="#71717A" strokeWidth="1.5" />
        <line x1="89" y1="45.5" x2="96" y2="45" stroke="#71717A" strokeWidth="1.5" />
        <path d="M54 45.5 Q60 44 66 45.5" stroke="#A1A1AA" strokeWidth="1.8" fill="none" />
        <path
          d="M30 43.5 C35 41.2, 48 41.2, 55 43.8 L54 49.6 C47 52.2, 35 51.8, 31 48.6 Z"
          fill="#09090B"
          stroke="#3F3F46"
          strokeWidth="0.9"
        />
        <path
          d="M65 43.8 C72 41.2, 85 41.2, 90 43.5 L89 48.6 C85 51.8, 73 52.2, 66 49.6 Z"
          fill="#09090B"
          stroke="#3F3F46"
          strokeWidth="0.9"
        />
        <line x1="35" y1="48.5" x2="41" y2="43" stroke="#FFFFFF" strokeWidth="1.3" opacity="0.35" strokeLinecap="round" />
        <line x1="40" y1="49" x2="44.5" y2="44.5" stroke="#4ADE80" strokeWidth="1.1" opacity="0.45" strokeLinecap="round" />
        <line x1="70" y1="48.5" x2="76" y2="43" stroke="#FFFFFF" strokeWidth="1.3" opacity="0.35" strokeLinecap="round" />
        <line x1="75" y1="49" x2="79.5" y2="44.5" stroke="#4ADE80" strokeWidth="1.1" opacity="0.45" strokeLinecap="round" />
      </g>
    ),
  }),

  luke: (_mood, animate) => ({
    back: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Sabre de luz verde-esmeralda de Luke Skywalker (O Retorno de Jedi) */}
        <line
          x1="98"
          y1="72"
          x2="109"
          y2="16"
          stroke="#22C55E"
          strokeWidth="6.2"
          opacity="0.34"
          className={animate ? 'capy-sparkle' : ''}
        />
        <line x1="98" y1="72" x2="109" y2="16" stroke="#4ADE80" strokeWidth="3.1" />
        <line x1="98" y1="71" x2="108.8" y2="17" stroke="#ECFDF5" strokeWidth="1.25" />
        {/* Empunhadura metálica preta/prata com detalhe dourado */}
        <g transform="translate(97.5, 76) rotate(11)">
          <rect x="-2.7" y="-5" width="5.4" height="14.5" rx="1.4" fill="#334155" stroke="#94A3B8" strokeWidth="0.8" />
          <rect x="-3.1" y="-5.2" width="6.2" height="2.4" rx="0.8" fill="#D97706" />
          <line x1="-2.3" y1="0" x2="2.3" y2="0" stroke="#0F172A" strokeWidth="1.3" />
          <line x1="-2.3" y1="3.2" x2="2.3" y2="3.2" stroke="#0F172A" strokeWidth="1.3" />
          <line x1="-2.3" y1="6.4" x2="2.3" y2="6.4" stroke="#0F172A" strokeWidth="1.3" />
        </g>
      </g>
    ),
    body: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Túnica preta icônica do Luke em O Retorno de Jedi com aba cinza dobrada */}
        <path
          d="M30 76 C30 68, 90 68, 90 76 L91 103 C91 107, 84 109, 77 109 H43 C36 109, 29 107, 29 103 Z"
          fill="#18181B"
          stroke="#3F3F46"
          strokeWidth="0.9"
        />
        {/* Gola alta justa Jedi */}
        <path d="M44 71 H76 L73 76 H47 Z" fill="#27272A" />
        {/* Aba frontal cinza-grafite dobrada sobre o peito (detalhe marcante do Episódio VI) */}
        <path d="M53 74 L73 74 L68 91 L53 89 Z" fill="#52525B" stroke="#71717A" strokeWidth="0.9" />
        <line x1="53" y1="74" x2="53" y2="94" stroke="#09090B" strokeWidth="1.3" />
        {/* Cinto de couro preto com fivela metálica prateada */}
        <rect x="31" y="92" width="58" height="5.5" rx="2" fill="#09090B" stroke="#3F3F46" strokeWidth="0.8" />
        <rect x="55" y="91.5" width="10" height="6.5" rx="1.4" fill="#CBD5E1" stroke="#475569" strokeWidth="0.9" />
        <rect x="57.5" y="93.2" width="5" height="3.1" rx="0.6" fill="#18181B" />
      </g>
    ),
    paws: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Mangas pretas da túnica Jedi + luva preta cibernética na mão direita (viewer left) e mão natural na outra */}
        <rect x="27.5" y="90" width="9.5" height="13" rx="4.7" fill="#18181B" stroke="#52525B" strokeWidth="0.95" />
        <rect x="83" y="90" width="9.5" height="13" rx="4.7" fill="#8D6040" stroke="#6E4A2E" strokeWidth="0.7" />
        <rect x="26.5" y="79" width="11.5" height="14.5" rx="5.2" fill="#18181B" stroke="#3F3F46" strokeWidth="0.95" />
        <rect x="82" y="79" width="11.5" height="14.5" rx="5.2" fill="#18181B" stroke="#3F3F46" strokeWidth="0.95" />
        <line x1="28.5" y1="94" x2="36" y2="94" stroke="#52525B" strokeWidth="1" />
      </g>
    ),
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Cabelo loiro-areia repartido e escovado para o lado do Luke Skywalker */}
        <path
          d="M22 44 C22 22, 39 14, 59 15 C78 15, 96 22, 98 44 C92 38, 86 34, 78 32 C68 30, 58 31, 47 36 C42 30, 36 33, 28 38 Z"
          fill="#C69C5D"
          stroke="#9A723B"
          strokeWidth="0.8"
        />
        {/* Mechas suaves caídas na lateral das têmporas */}
        <path d="M23 38 C21 44, 23 50, 27 52 L30 42 Z" fill="#B5894B" />
        <path d="M97 38 C99 44, 97 50, 93 52 L90 42 Z" fill="#B5894B" />
        {/* Franja repartida suave + brilho loiro-dourado */}
        <path d="M44 20 C56 17, 72 19, 85 27" stroke="#E8C688" strokeWidth="1.8" fill="none" />
        <path d="M35 27 C43 24, 51 25, 58 29" stroke="#E8C688" strokeWidth="1.3" fill="none" opacity="0.85" />
      </g>
    ),
    face: (
      <g stroke="#6E4E27" strokeWidth="1.4" strokeLinecap="round">
        <path d="M38 41.2 Q43 39.8 48 41.2" fill="none" />
        <path d="M72 41.2 Q77 39.8 82 41.2" fill="none" />
      </g>
    ),
  }),
};
