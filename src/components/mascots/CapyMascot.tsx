export type CapyCostume =
  | 'classic'
  | 'mario'
  | 'sonic'
  | 'dexter'
  | 'harry'
  | 'raiden'
  | 'link'
  | 'jedi';

export type CapyMood = 'idle' | 'thinking' | 'celebrating' | 'encouraging' | 'focused';

export const COSTUME_LABELS: Record<CapyCostume, string> = {
  classic: 'Capy Clássica',
  mario: 'Capy Mario',
  sonic: 'Capy Sonic',
  dexter: 'Capy Dexter',
  harry: 'Capy Harry',
  raiden: 'Capy Raiden',
  link: 'Capy Link',
  jedi: 'Capy Jedi',
};

interface CapyMascotProps {
  costume?: CapyCostume;
  mood?: CapyMood;
  size?: number;
  className?: string;
  animate?: boolean;
}

/**
 * Capy — Mascote oficial do Trilha SI (capivara minimalista com cosplays icônicos
 * de jogos, séries e filmes: Mario, Sonic, Dexter, Harry Potter, Raiden, Link e Jedi).
 */
export function CapyMascot({
  costume = 'classic',
  mood = 'idle',
  size = 88,
  className = '',
  animate = true,
}: CapyMascotProps) {
  const animClass = !animate
    ? ''
    : mood === 'celebrating'
      ? 'animate-mascot-celebrate'
      : 'animate-mascot-float';

  const headClass = animate && mood === 'thinking' ? 'capy-head-thinking' : '';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 select-none ${animClass} ${className}`}
      role="img"
      aria-label={`${COSTUME_LABELS[costume]} (${mood})`}
    >
      {/* Sombra de apoio suave */}
      <ellipse cx="60" cy="112" rx="30" ry="4.2" className="fill-slate-900/10 dark:fill-black/35" />

      {/* ============================================================
          CAMADA TRASEIRA DE COSTUMES (espinhos, capa, espada, sabre)
         ============================================================ */}
      {costume === 'sonic' && (
        <g>
          {/* Espinhos azuis estilizados atrás da cabeça */}
          <path d="M82 32 L111 26 L92 48 Z" fill="#1D63ED" />
          <path d="M87 46 L114 48 L92 62 Z" fill="#1852C9" />
          <path d="M84 58 L107 68 L85 72 Z" fill="#1445AC" />
          {/* Anel dourado flutuante */}
          <circle
            cx="18"
            cy="34"
            r="7.5"
            stroke="#F59E0B"
            strokeWidth="3.2"
            fill="none"
            className={animate ? 'capy-sparkle' : ''}
          />
        </g>
      )}

      {costume === 'raiden' && (
        <g>
          {/* Lâmina HF (High-Frequency Katana) nas costas */}
          <path d="M90 66 L111 16 L115 19 L95 70 Z" fill="#CBD5E1" stroke="#475569" strokeWidth="1" />
          <rect x="86" y="64" width="11" height="4" rx="1.5" transform="rotate(-22 86 64)" fill="#1E293B" />
          <line x1="94" y1="62" x2="112" y2="20" stroke="#38BDF8" strokeWidth="1.2" opacity="0.85" />
        </g>
      )}

      {costume === 'link' && (
        <g>
          {/* Gorro verde pontudo caído para trás */}
          <path d="M74 28 C94 26, 108 36, 108 49 C96 47, 86 44, 78 40 Z" fill="#1E824C" />
          <path d="M76 28 C92 27, 103 34, 105 43" stroke="#166534" strokeWidth="1.5" fill="none" />
        </g>
      )}

      {costume === 'jedi' && (
        <g>
          {/* Manto externo Jedi */}
          <path d="M26 78 C24 68, 96 68, 94 78 L98 106 L22 106 Z" fill="#5C4033" />
          {/* Sabre de luz azul */}
          <rect x="97" y="72" width="5" height="14" rx="1.5" fill="#475569" />
          <line
            x1="99.5"
            y1="71"
            x2="99.5"
            y2="24"
            stroke="#38BDF8"
            strokeWidth="4.5"
            strokeLinecap="round"
            opacity="0.35"
          />
          <line
            x1="99.5"
            y1="71"
            x2="99.5"
            y2="24"
            stroke="#0EA5E9"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <line
            x1="99.5"
            y1="70"
            x2="99.5"
            y2="25"
            stroke="#E0F2FE"
            strokeWidth="1"
            strokeLinecap="round"
          />
        </g>
      )}

      {/* ============================================================
          CORPO BASE DA CAPIVARA (rechonchudo e sereno)
         ============================================================ */}
      <path
        d="M32 76 C32 66, 88 66, 88 76 L90 100 C90 106, 84 109, 77 109 L43 109 C36 109, 30 106, 30 100 Z"
        fill="#A47551"
      />
      {/* Barriguinha mais clara */}
      <ellipse cx="60" cy="92" rx="18" ry="14" fill="#C69C78" />

      {/* ============================================================
          ROUPAS DO CORPO POR COSPLAY
         ============================================================ */}
      {costume === 'classic' && (
        <g>
          {/* Cachecol minimalista azul-cobalto */}
          <rect x="35" y="72" width="50" height="10" rx="5" fill="#1D4ED8" />
          <path d="M68 80 L78 80 L80 94 L69 92 Z" fill="#1E40AF" />
        </g>
      )}

      {costume === 'mario' && (
        <g>
          {/* Camisa vermelha */}
          <path d="M32 76 C32 69, 88 69, 88 76 L89 96 L31 96 Z" fill="#DC2626" />
          {/* Macacão azul */}
          <path d="M37 86 H83 L86 106 C85 108, 80 109, 76 109 H44 C40 109, 35 108, 34 106 Z" fill="#1D4ED8" />
          <rect x="42" y="73" width="7" height="16" rx="2" fill="#1D4ED8" />
          <rect x="71" y="73" width="7" height="16" rx="2" fill="#1D4ED8" />
          {/* Botões dourados do macacão */}
          <circle cx="45.5" cy="87" r="3" fill="#FACC15" />
          <circle cx="74.5" cy="87" r="3" fill="#FACC15" />
        </g>
      )}

      {costume === 'sonic' && (
        <g>
          {/* Peito azul estiloso + barriga creme */}
          <path
            d="M32 76 C32 68, 88 68, 88 76 L89 101 C89 106, 84 109, 77 109 H43 C36 109, 31 106, 31 101 Z"
            fill="#1D63ED"
          />
          <ellipse cx="60" cy="91" rx="16" ry="13" fill="#F3D5B5" />
          {/* Tênis vermelhos com faixa branca */}
          <rect x="33" y="102" width="18" height="7" rx="3.5" fill="#DC2626" />
          <rect x="40" y="102" width="4" height="7" fill="#FFFFFF" />
          <rect x="69" y="102" width="18" height="7" rx="3.5" fill="#DC2626" />
          <rect x="76" y="102" width="4" height="7" fill="#FFFFFF" />
        </g>
      )}

      {costume === 'dexter' && (
        <g>
          {/* Camisa Henley verde-oliva característica */}
          <path
            d="M32 76 C32 68, 88 68, 88 76 L89 102 C89 107, 83 109, 77 109 H43 C37 109, 31 107, 31 102 Z"
            fill="#3F4F3A"
          />
          {/* Carcela/botões Henley */}
          <path d="M56 72 H64 L63 87 H57 Z" fill="#2F3C2B" />
          <circle cx="60" cy="77" r="1.3" fill="#D1D5DB" />
          <circle cx="60" cy="82.5" r="1.3" fill="#D1D5DB" />
          {/* Crachá forense minimalista */}
          <rect x="68" y="83" width="13" height="16" rx="2" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1" />
          <rect x="70.5" y="85.5" width="8" height="5" rx="1" fill="#1D4ED8" />
          <line x1="70.5" y1="93.5" x2="78.5" y2="93.5" stroke="#64748B" strokeWidth="1.2" />
          <line x1="70.5" y1="96" x2="76" y2="96" stroke="#94A3B8" strokeWidth="1.2" />
        </g>
      )}

      {costume === 'harry' && (
        <g>
          {/* Túnica preta de Hogwarts */}
          <path
            d="M31 76 C31 68, 89 68, 89 76 L91 103 C91 107, 85 109, 78 109 H42 C35 109, 29 107, 29 103 Z"
            fill="#1F2937"
          />
          {/* Camisa e gravata discretas */}
          <polygon points="52,74 68,74 60,92" fill="#F8FAFC" />
          <polygon points="58,76 62,76 61.5,89 60,91 58.5,89" fill="#991B1B" />
          {/* Cachecol listrado bordô e dourado */}
          <rect x="35" y="72" width="50" height="9.5" rx="4.5" fill="#991B1B" />
          <rect x="44" y="72" width="5" height="9.5" fill="#F59E0B" />
          <rect x="57" y="72" width="5" height="9.5" fill="#F59E0B" />
          <rect x="70" y="72" width="5" height="9.5" fill="#F59E0B" />
          <path d="M68 80 H78 V97 H68 Z" fill="#991B1B" />
          <rect x="68" y="84" width="10" height="3.2" fill="#F59E0B" />
          <rect x="68" y="91" width="10" height="3.2" fill="#F59E0B" />
          {/* Mini varinha mágica */}
          <line x1="88" y1="91" x2="105" y2="78" stroke="#78350F" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="106" cy="77" r="2.2" fill="#F59E0B" className={animate ? 'capy-sparkle' : ''} />
        </g>
      )}

      {costume === 'raiden' && (
        <g>
          {/* Armadura cyborg cinza-grafite com detalhes ciano */}
          <path
            d="M31 76 C31 68, 89 68, 89 76 L90 103 C90 107, 84 109, 77 109 H43 C36 109, 30 107, 30 103 Z"
            fill="#1E293B"
          />
          <path d="M40 76 L60 88 L80 76 L76 104 H44 Z" fill="#334155" />
          {/* Linhas cibernéticas luminosas */}
          <path d="M45 84 L60 91 L75 84" stroke="#38BDF8" strokeWidth="1.6" fill="none" />
          <circle cx="60" cy="96" r="2.5" fill="#38BDF8" />
        </g>
      )}

      {costume === 'link' && (
        <g>
          {/* Túnica verde de aventureiro + cinto diagonal */}
          <path
            d="M31 76 C31 68, 89 68, 89 76 L90 103 C90 107, 84 109, 77 109 H43 C36 109, 30 107, 30 103 Z"
            fill="#1E824C"
          />
          <line x1="40" y1="73" x2="80" y2="105" stroke="#78350F" strokeWidth="5" strokeLinecap="round" />
          <rect x="33" y="93" width="54" height="5.5" rx="2" fill="#78350F" />
          <rect x="55" y="92" width="10" height="7.5" rx="1.5" fill="#F59E0B" />
        </g>
      )}

      {costume === 'jedi' && (
        <g>
          {/* Túnica interna creme cruzada + cinto */}
          <path
            d="M36 74 H84 L85 107 H35 Z"
            fill="#E7D8C5"
          />
          <path d="M44 74 L68 95" stroke="#B08968" strokeWidth="2.5" />
          <path d="M76 74 L52 95" stroke="#B08968" strokeWidth="2.5" />
          <rect x="35" y="92" width="50" height="6" rx="2" fill="#5C4033" />
          <rect x="56" y="92" width="8" height="6" rx="1" fill="#D97706" />
        </g>
      )}

      {/* Patinhas (erguidas na comemoração ou apoiadas) */}
      {mood === 'celebrating' ? (
        <g>
          <rect
            x="21"
            y="71"
            width="11"
            height="19"
            rx="5.5"
            transform="rotate(-24 21 71)"
            fill={costume === 'sonic' ? '#F8FAFC' : costume === 'raiden' ? '#475569' : '#8D6040'}
          />
          <rect
            x="88"
            y="66"
            width="11"
            height="19"
            rx="5.5"
            transform="rotate(24 88 66)"
            fill={costume === 'sonic' ? '#F8FAFC' : costume === 'raiden' ? '#475569' : '#8D6040'}
          />
          <path
            className={animate ? 'capy-sparkle' : ''}
            d="M17 30 L19.5 25 L22 30 L27 32.5 L22 35 L19.5 40 L17 35 L12 32.5 Z"
            fill="#1E9E5A"
          />
        </g>
      ) : (
        <g>
          <rect
            x="31"
            y="87"
            width="10"
            height="16"
            rx="5"
            fill={costume === 'sonic' ? '#F8FAFC' : costume === 'raiden' ? '#475569' : '#8D6040'}
          />
          <rect
            x="79"
            y="87"
            width="10"
            height="16"
            rx="5"
            fill={costume === 'sonic' ? '#F8FAFC' : costume === 'raiden' ? '#475569' : '#8D6040'}
          />
        </g>
      )}

      {/* ============================================================
          CABEÇA DA CAPIVARA (silhueta arredondada característica + acessórios)
         ============================================================ */}
      <g className={headClass}>
        {/* Orelhinhas pequenas e redondas de capivara (animadas) */}
        <g className={animate ? 'capy-ear-left' : ''}>
          <ellipse cx="31" cy="36" rx="7.5" ry="8.5" transform="rotate(-18 31 36)" fill="#8D6040" />
          <ellipse cx="32" cy="37" rx="3.8" ry="4.8" transform="rotate(-18 32 37)" fill="#D9B391" />
        </g>
        <g className={animate ? 'capy-ear-right' : ''}>
          <ellipse cx="89" cy="36" rx="7.5" ry="8.5" transform="rotate(18 89 36)" fill="#8D6040" />
          <ellipse cx="88" cy="37" rx="3.8" ry="4.8" transform="rotate(18 88 37)" fill="#D9B391" />
        </g>

        {/* Formato clássico da cabeça de capivara (ampla, tranquila e macia) */}
        <rect x="24" y="29" width="72" height="48" rx="22" fill="#B3825B" />

        {/* Sombra sutil do focinho largo de capivara */}
        <rect x="37" y="49" width="46" height="27" rx="13.5" fill="#9A6B47" />

        {/* Bochechinhas suaves */}
        <ellipse cx="33" cy="57" rx="4.5" ry="2.6" fill="#E07A5F" opacity="0.35" />
        <ellipse cx="87" cy="57" rx="4.5" ry="2.6" fill="#E07A5F" opacity="0.35" />

        {/* Cabelo prateado e mandíbula cibernética do Raiden */}
        {costume === 'raiden' && (
          <g>
            {/* Mandíbula metálica inferior */}
            <path d="M36 67 C44 76, 76 76, 84 67 L80 76 C70 79, 50 79, 40 76 Z" fill="#475569" />
            <line x1="48" y1="73" x2="72" y2="73" stroke="#94A3B8" strokeWidth="1.2" />
            {/* Cabelo platinado estilizado */}
            <path d="M24 44 C26 24, 48 18, 66 20 C84 22, 95 31, 97 46 L86 35 L74 40 L60 31 L44 38 L32 34 Z" fill="#E2E8F0" />
            <path d="M38 25 L52 36 L68 23 L82 35" stroke="#CBD5E1" strokeWidth="1.5" fill="none" />
          </g>
        )}

        {/* Cicatriz discreta e cabelo arrepiado do Harry */}
        {costume === 'harry' && (
          <g>
            <path d="M27 40 C30 23, 50 20, 62 21 C78 22, 90 28, 93 40 C82 32, 70 33, 60 30 C48 33, 36 33, 27 40 Z" fill="#1F2937" />
            <path d="M68 33 L65.5 37.5 L68.5 37.5 L66 42" stroke="#F59E0B" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}

        {/* Boné vermelho do Mario (com M icônico) */}
        {costume === 'mario' && (
          <g>
            <path d="M24 38 C26 20, 44 15, 60 15 C76 15, 94 20, 96 38 Z" fill="#DC2626" />
            <path d="M21 37 C38 32, 82 32, 99 37 C98 41, 82 39, 60 39 C38 39, 22 41, 21 37 Z" fill="#B91C1C" />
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
        )}

        {/* Touca azul do Sonic conectada aos espinhos traseiros */}
        {costume === 'sonic' && (
          <path
            d="M25 41 C27 23, 46 18, 63 19 C81 20, 93 29, 95 43 C83 34, 67 32, 50 33 C38 34, 30 37, 25 41 Z"
            fill="#1D63ED"
          />
        )}

        {/* Gorro verde frontal do Link */}
        {costume === 'link' && (
          <g>
            <path d="M24 39 C28 21, 46 17, 60 17 C75 17, 92 22, 96 39 Z" fill="#1E824C" />
            <rect x="23" y="34" width="74" height="6.5" rx="3.2" fill="#86EFAC" />
            <polygon points="60,22 65,30 55,30" fill="#FACC15" />
          </g>
        )}

        {/* Laranjinha zen na cabeça da Capy clássica */}
        {costume === 'classic' && (
          <g>
            <circle cx="60" cy="23" r="7.5" fill="#F97316" />
            <ellipse cx="64" cy="15.5" rx="4" ry="2.2" transform="rotate(-20 64 15.5)" fill="#1E9E5A" />
          </g>
        )}

        {/* Topete sutil do Dexter */}
        {costume === 'dexter' && (
          <path d="M40 31 C48 23, 66 23, 76 30 C66 29, 50 29, 40 31 Z" fill="#7C4A2D" />
        )}

        {/* Faixa de foco / capuz leve do Jedi */}
        {costume === 'jedi' && (
          <path
            d="M23 44 C25 22, 42 16, 60 16 C78 16, 95 22, 97 44 C88 30, 74 26, 60 26 C46 26, 32 30, 23 44 Z"
            fill="#5C4033"
          />
        )}

        {/* ============================================================
            OLHOS (expressivos + piscada natural)
           ============================================================ */}
        {mood === 'celebrating' ? (
          <g stroke="#1E293B" strokeWidth="2.8" strokeLinecap="round" fill="none">
            <path d="M38 47 Q43 42 48 47" />
            <path d="M72 47 Q77 42 82 47" />
          </g>
        ) : (
          <g className={animate ? 'capy-eyes' : ''}>
            <circle cx="43" cy={mood === 'thinking' ? 45.5 : 47} r="3.4" fill="#1E293B" />
            <circle cx="77" cy={mood === 'thinking' ? 45.5 : 47} r="3.4" fill="#1E293B" />
            <circle cx="44.2" cy={mood === 'thinking' ? 44.3 : 45.8} r="1.15" fill="#FFFFFF" />
            <circle cx="78.2" cy={mood === 'thinking' ? 44.3 : 45.8} r="1.15" fill="#FFFFFF" />
          </g>
        )}

        {/* Sobrancelhas gentis no modo encouraging */}
        {mood === 'encouraging' && (
          <g stroke="#5C3A21" strokeWidth="1.8" strokeLinecap="round">
            <path d="M38 40 L47 41.5" />
            <path d="M82 40 L73 41.5" />
          </g>
        )}

        {/* Óculos redondos do Harry */}
        {costume === 'harry' && (
          <g stroke="#111827" strokeWidth="2.3" fill="none">
            <circle cx="43" cy="47" r="9.2" fill="#FFFFFF" fillOpacity="0.22" />
            <circle cx="77" cy="47" r="9.2" fill="#FFFFFF" fillOpacity="0.22" />
            <line x1="52.2" y1="47" x2="67.8" y2="47" />
          </g>
        )}

        {/* Viseira cibernética no olho esquerdo do Raiden */}
        {costume === 'raiden' && (
          <g>
            <path d="M24 44 L51 44 L51 52 L24 49 Z" fill="#0F172A" />
            <circle cx="43" cy="47.5" r="2.6" fill="#38BDF8" />
          </g>
        )}

        {/* ============================================================
            FOCINHO, NARINAS E BOQUINHA DE CAPIVARA (+ bigode Mario!)
           ============================================================ */}
        <ellipse cx="54" cy="57.5" rx="2.3" ry="1.6" fill="#3E2723" />
        <ellipse cx="66" cy="57.5" rx="2.3" ry="1.6" fill="#3E2723" />

        {costume === 'mario' ? (
          /* Bigode icônico estilizado */
          <path
            d="M44 65 C48 61, 55 61, 60 64 C65 61, 72 61, 76 65 C72 69, 64 68, 60 66 C56 68, 48 69, 44 65 Z"
            fill="#3B2314"
          />
        ) : (
          /* Boquinha clássica em Y invertido da capivara */
          <g stroke="#3E2723" strokeWidth="2" strokeLinecap="round" fill="none">
            <line x1="60" y1="59" x2="60" y2="65.5" />
            {mood === 'encouraging' ? (
              <path d="M55 67.5 Q60 65.5 65 67.5" />
            ) : (
              <path d="M54 66 Q60 69.5 66 66" />
            )}
          </g>
        )}

        {/* Pontinhos de pensamento discretos no modo thinking */}
        {mood === 'thinking' && (
          <g className={animate ? 'capy-sparkle' : ''}>
            <circle cx="101" cy="23" r="2.2" fill="#D97706" />
            <circle cx="107" cy="16" r="3.4" fill="#D97706" />
          </g>
        )}
      </g>
    </svg>
  );
}
