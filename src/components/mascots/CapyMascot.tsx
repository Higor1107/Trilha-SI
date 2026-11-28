export type CapyCostume =
  | 'classic'
  | 'mario'
  | 'sonic'
  | 'dexter'
  | 'harry'
  | 'raiden'
  | 'neo'
  | 'jedi';

export type CapyMood = 'idle' | 'thinking' | 'celebrating' | 'encouraging' | 'focused';

export const COSTUME_LABELS: Record<CapyCostume, string> = {
  classic: 'Capy Clássica',
  mario: 'Capy Mario',
  sonic: 'Capy Sonic',
  dexter: 'Capy Dexter',
  harry: 'Capy Harry',
  raiden: 'Capy Raiden',
  neo: 'Capy Neo',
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
 * de jogos, séries e filmes: Mario, Sonic, Dexter, Harry Potter, Raiden MGR:R, Neo e Jedi).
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

  const pawFill =
    costume === 'sonic'
      ? '#F8FAFC'
      : costume === 'raiden'
        ? '#334155'
        : costume === 'neo'
          ? '#18181B'
          : '#8D6040';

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
          CAMADA TRASEIRA DE COSTUMES (espinhos, katana, chuva Matrix, sabre)
         ============================================================ */}
      {costume === 'sonic' && (
        <g>
          {/* Espinhos aerodinâmicos curvados do Sonic */}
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
          {/* Anel dourado icônico com brilho */}
          <g className={animate ? 'capy-sparkle' : ''}>
            <circle cx="15" cy="31" r="7.8" stroke="#F59E0B" strokeWidth="3.2" fill="none" />
            <path
              d="M11 26.5 A6.5 6.5 0 0 1 18.5 25.5"
              stroke="#FEF08A"
              strokeWidth="1.3"
              strokeLinecap="round"
              fill="none"
            />
          </g>
        </g>
      )}

      {costume === 'raiden' && (
        <g>
          {/* High-Frequency Katana lisa e limpa com brilho ciano suave */}
          <path d="M85 67 L110 13 C112 11, 115 12, 114 15 L91 71 Z" fill="#334155" />
          <path d="M89 69 L113 14 C114.5 13, 116 14.5, 115 16.5 L92 71 Z" fill="#E2E8F0" />
          <line
            x1="91.5"
            y1="68"
            x2="114"
            y2="16"
            stroke="#38BDF8"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <rect
            x="81"
            y="66"
            width="13"
            height="4.2"
            rx="2"
            transform="rotate(-24 81 66)"
            fill="#1E293B"
          />
          {/* Mechas longas e fluidas do cabelo platinado esvoaçando para a esquerda (curvas Bezier lisas) */}
          <path
            d="M36 22 C22 19, 12 27, 9 37 C17 36, 22 37, 25 40 C15 43, 11 49, 12 56 C19 53, 25 52, 30 52 C23 57, 21 62, 23 67 C28 63, 32 58, 35 52 Z"
            fill="#CBD5E1"
          />
          <path
            d="M88 27 C96 27, 101 34, 100 43 C96 42, 93 43, 91 46 C95 49, 96 54, 93 59 L88 49 Z"
            fill="#CBD5E1"
          />
          {/* Aletas lisas e arredondadas nos ombros (silhueta icônica MGR:R sem serrilhado) */}
          <path d="M26 78 C22 72, 21 67, 23 66 C26 66, 30 70, 33 74 Z" fill="#334155" />
          <path d="M94 78 C98 72, 99 67, 97 66 C94 66, 90 70, 87 74 Z" fill="#334155" />
        </g>
      )}

      {costume === 'neo' && (
        <g>
          {/* Chuva digital minimalista de Matrix ao fundo */}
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
          {/* Caimento traseiro do sobretudo preto */}
          <path d="M27 77 L23 107 L97 107 L93 77 Z" fill="#09090B" />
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
          <path
            d="M37 86 H83 L86 106 C85 108, 80 109, 76 109 H44 C40 109, 35 108, 34 106 Z"
            fill="#1D4ED8"
          />
          <rect x="42" y="73" width="7" height="16" rx="2" fill="#1D4ED8" />
          <rect x="71" y="73" width="7" height="16" rx="2" fill="#1D4ED8" />
          {/* Botões dourados do macacão */}
          <circle cx="45.5" cy="87" r="3" fill="#FACC15" />
          <circle cx="74.5" cy="87" r="3" fill="#FACC15" />
        </g>
      )}

      {costume === 'sonic' && (
        <g>
          {/* Corpo azul cobalto + barriga creme */}
          <path
            d="M32 76 C32 68, 88 68, 88 76 L89 100 C89 105, 84 108, 77 108 H43 C36 108, 31 105, 31 100 Z"
            fill="#1D63ED"
          />
          <ellipse cx="60" cy="89" rx="15.5" ry="12" fill="#F5D6B3" />
          {/* Meias brancas dobradas */}
          <rect x="35" y="98" width="14" height="4.5" rx="2" fill="#F8FAFC" />
          <rect x="71" y="98" width="14" height="4.5" rx="2" fill="#F8FAFC" />
          {/* Tênis vermelhos clássicos com faixa branca, fivela dourada e solado */}
          <rect x="31" y="101.5" width="21" height="8" rx="4" fill="#DC2626" />
          <rect x="39.5" y="101.5" width="4.5" height="7.2" fill="#FFFFFF" />
          <rect x="32.5" y="104.2" width="3" height="3" rx="0.8" fill="#FACC15" />
          <rect x="32" y="108" width="19" height="1.8" rx="0.9" fill="#CBD5E1" />

          <rect x="68" y="101.5" width="21" height="8" rx="4" fill="#DC2626" />
          <rect x="76" y="101.5" width="4.5" height="7.2" fill="#FFFFFF" />
          <rect x="84.5" y="104.2" width="3" height="3" rx="0.8" fill="#FACC15" />
          <rect x="69" y="108" width="19" height="1.8" rx="0.9" fill="#CBD5E1" />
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
          <rect
            x="68"
            y="83"
            width="13"
            height="16"
            rx="2"
            fill="#F8FAFC"
            stroke="#94A3B8"
            strokeWidth="1"
          />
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
      )}

      {costume === 'raiden' && (
        <g>
          {/* Armadura Cyborg MGR:R em formas vetoriais limpas e lisas */}
          <path
            d="M29 76 C29 68, 91 68, 91 76 L90 103 C90 107, 84 109, 77 109 H43 C36 109, 30 107, 30 103 Z"
            fill="#182232"
          />
          {/* Ombreiras lisas em grafite */}
          <path d="M27 79 C29 71, 41 70, 45 77 L41 87 L28 85 Z" fill="#334155" />
          <path d="M93 79 C91 71, 79 70, 75 77 L79 87 L92 85 Z" fill="#334155" />
          {/* Colarinho cibernético em Y e placa assimétrica de titânio */}
          <path d="M40 75 L60 85 L80 75 L76 89 L60 94 L44 89 Z" fill="#273549" />
          <path d="M65 82 L86 78 L87 93 L68 96 Z" fill="#475569" />
          <path d="M56.5 81 H63.5 L62.5 92 L60 95 L57.5 92 Z" fill="#CBD5E1" />
          {/* Segmentação abdominal limpa (3 barras espaçadas) */}
          <rect x="46" y="96.5" width="28" height="3.2" rx="1.6" fill="#475569" />
          <rect x="49" y="102" width="22" height="3.2" rx="1.6" fill="#334155" />
        </g>
      )}

      {costume === 'neo' && (
        <g>
          {/* Sobretudo preto longo do Neo (Matrix) */}
          <path
            d="M30 76 C30 68, 90 68, 90 76 L93 105 C93 108, 86 109, 78 109 H42 C34 109, 27 108, 27 105 Z"
            fill="#18181B"
            stroke="#3F3F46"
            strokeWidth="0.9"
          />
          {/* Gola alta estruturada (estilo Nehru/Mandarin clássica do Neo) */}
          <path
            d="M39 72 C39 67.5, 81 67.5, 81 72 L78 81 H42 Z"
            fill="#27272A"
            stroke="#3F3F46"
            strokeWidth="1"
          />
          {/* Abertura central escura + botões minimalistas */}
          <path d="M56 72 L60 83 L64 72 Z" fill="#09090B" />
          <line x1="60" y1="83" x2="60" y2="108" stroke="#09090B" strokeWidth="1.8" />
          <line x1="57" y1="84" x2="57" y2="107" stroke="#27272A" strokeWidth="1" />
          <circle cx="63.5" cy="88" r="1.2" fill="#52525B" />
          <circle cx="63.5" cy="94" r="1.2" fill="#52525B" />
          <circle cx="63.5" cy="100" r="1.2" fill="#52525B" />
          {/* Bolsos discretos do sobretudo */}
          <line x1="36" y1="98" x2="47" y2="98" stroke="#3F3F46" strokeWidth="1.3" strokeLinecap="round" />
          <line x1="73" y1="98" x2="84" y2="98" stroke="#3F3F46" strokeWidth="1.3" strokeLinecap="round" />
        </g>
      )}

      {costume === 'jedi' && (
        <g>
          {/* Túnica interna creme cruzada + cinto */}
          <path d="M36 74 H84 L85 107 H35 Z" fill="#E7D8C5" />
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
      ) : (
        <g>
          <rect x="31" y="87" width="10" height="16" rx="5" fill={pawFill} />
          <rect x="79" y="87" width="10" height="16" rx="5" fill={pawFill} />
          {costume === 'sonic' && (
            <>
              <rect x="30" y="86" width="12" height="3.2" rx="1.6" fill="#E2E8F0" />
              <rect x="78" y="86" width="12" height="3.2" rx="1.6" fill="#E2E8F0" />
            </>
          )}
          {costume === 'neo' && (
            <>
              <circle cx="36" cy="100" r="3.6" fill="#8D6040" />
              <circle cx="84" cy="100" r="3.6" fill="#8D6040" />
            </>
          )}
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

        {/* Bochechinhas suaves (omitidas apenas no Raiden pela mandíbula metálica) */}
        {costume !== 'raiden' && (
          <>
            <ellipse cx="33" cy="57" rx="4.5" ry="2.6" fill="#E07A5F" opacity="0.35" />
            <ellipse cx="87" cy="57" rx="4.5" ry="2.6" fill="#E07A5F" opacity="0.35" />
          </>
        )}

        {/* Mandíbula cibernética lisa e suportes laterais suaves nas bochechas */}
        {costume === 'raiden' && (
          <g>
            {/* Suportes laterais lisos abraçando o contorno da bochecha */}
            <path
              d="M24 46 C24 58, 28 69, 44 76 L46 70 C34 65, 31 57, 30 47 Z"
              fill="#1E293B"
            />
            <path
              d="M96 46 C96 58, 92 69, 76 76 L74 70 C86 65, 89 57, 90 47 Z"
              fill="#1E293B"
            />
            {/* Protetor de mandíbula em aço claro com 3 divisões limpas e legíveis */}
            <path
              d="M44 69 C52 72, 68 72, 76 69 L73 78.5 C66 81, 54 81, 47 78.5 Z"
              fill="#CBD5E1"
            />
            <rect x="52.5" y="72.5" width="2.2" height="5" rx="1.1" fill="#334155" />
            <rect x="58.9" y="73" width="2.2" height="5.2" rx="1.1" fill="#334155" />
            <rect x="65.3" y="72.5" width="2.2" height="5" rx="1.1" fill="#334155" />
          </g>
        )}

        {/* Cicatriz discreta e cabelo arrepiado do Harry */}
        {costume === 'harry' && (
          <g>
            <path
              d="M27 40 C30 23, 50 20, 62 21 C78 22, 90 28, 93 40 C82 32, 70 33, 60 30 C48 33, 36 33, 27 40 Z"
              fill="#1F2937"
            />
            <path
              d="M68 33 L65.5 37.5 L68.5 37.5 L66 42"
              stroke="#F59E0B"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        )}

        {/* Boné vermelho do Mario (com M icônico) */}
        {costume === 'mario' && (
          <g>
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
        )}

        {/* Touca aerodinâmica azul do Sonic com orelhinhas pontudas de capuz */}
        {costume === 'sonic' && (
          <g>
            {/* Orelhinhas pontudas do capuz Sonic */}
            <path d="M30 29 L35 16 L47 24 Z" fill="#1D63ED" />
            <path d="M34 27 L36.8 20.5 L43 24.5 Z" fill="#F5D6B3" />
            <path d="M90 29 L85 16 L73 24 Z" fill="#1D63ED" />
            <path d="M86 27 L83.2 20.5 L77 24.5 Z" fill="#F5D6B3" />
            {/* Cúpula azul conectada aos espinhos */}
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
        )}

        {/* Cabelo escuro alinhado do Neo (Matrix) */}
        {costume === 'neo' && (
          <g>
            <path
              d="M25 40 C27 22, 45 18, 60 18 C75 18, 93 22, 95 40 C85 31, 72 30, 57 30 C44 30, 34 33, 25 40 Z"
              fill="#18181B"
              stroke="#3F3F46"
              strokeWidth="0.8"
            />
            <path
              d="M42 23 C54 20, 69 20, 80 25"
              stroke="#3F3F46"
              strokeWidth="1.4"
              strokeLinecap="round"
              fill="none"
            />
          </g>
        )}

        {/* Laranjinha zen na cabeça da Capy clássica */}
        {costume === 'classic' && (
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
        )}

        {/* Topete sutil do Dexter */}
        {costume === 'dexter' && (
          <path d="M40 31 C48 23, 66 23, 76 30 C66 29, 50 29, 40 31 Z" fill="#7C4A2D" />
        )}

        {/* Capuz leve do Jedi */}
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
            {costume === 'raiden' && (
              /* Halo vermelho Ripper icônico no olho direito visível (referências 1, 2 e 3) */
              <circle cx="43" cy="47" r="6.8" fill="#EF4444" opacity="0.32" />
            )}
            <circle cx="43" cy={mood === 'thinking' ? 45.5 : 47} r="3.4" fill="#1E293B" />
            <circle cx="77" cy={mood === 'thinking' ? 45.5 : 47} r="3.4" fill="#1E293B" />
            {costume === 'raiden' && (
              <>
                <circle cx="43" cy="47" r="2.6" fill="#DC2626" />
                <circle cx="43" cy="47" r="1.35" fill="#FCA5A5" />
              </>
            )}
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
        )}

        {/* Sobrancelhas expressivas */}
        {mood === 'encouraging' && (
          <g stroke="#5C3A21" strokeWidth="1.8" strokeLinecap="round">
            <path d="M38 40 L47 41.5" />
            <path d="M82 40 L73 41.5" />
          </g>
        )}

        {costume === 'sonic' && mood !== 'celebrating' && (
          <g stroke="#1E293B" strokeWidth="1.9" strokeLinecap="round">
            <path d="M37 40.5 L48 42.5" />
            <path d="M83 40.5 L72 42.5" />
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

        {/* Óculos escuros sem aro icônicos do Neo (Matrix) */}
        {costume === 'neo' && (
          <g>
            {/* Hastes laterais e ponte fina de titânio */}
            <line x1="24" y1="45" x2="31" y2="45.5" stroke="#71717A" strokeWidth="1.5" />
            <line x1="89" y1="45.5" x2="96" y2="45" stroke="#71717A" strokeWidth="1.5" />
            <path d="M54 45.5 Q60 44 66 45.5" stroke="#A1A1AA" strokeWidth="1.8" fill="none" />
            {/* Lente esquerda aerodinâmica */}
            <path
              d="M30 43.5 C35 41.2, 48 41.2, 55 43.8 L54 49.6 C47 52.2, 35 51.8, 31 48.6 Z"
              fill="#09090B"
              stroke="#3F3F46"
              strokeWidth="0.9"
            />
            {/* Lente direita aerodinâmica */}
            <path
              d="M65 43.8 C72 41.2, 85 41.2, 90 43.5 L89 48.6 C85 51.8, 73 52.2, 66 49.6 Z"
              fill="#09090B"
              stroke="#3F3F46"
              strokeWidth="0.9"
            />
            {/* Reflexo diagonal característico com leve brilho Matrix */}
            <line x1="35" y1="48.5" x2="41" y2="43" stroke="#FFFFFF" strokeWidth="1.3" opacity="0.35" strokeLinecap="round" />
            <line x1="40" y1="49" x2="44.5" y2="44.5" stroke="#4ADE80" strokeWidth="1.1" opacity="0.45" strokeLinecap="round" />
            <line x1="70" y1="48.5" x2="76" y2="43" stroke="#FFFFFF" strokeWidth="1.3" opacity="0.35" strokeLinecap="round" />
            <line x1="75" y1="49" x2="79.5" y2="44.5" stroke="#4ADE80" strokeWidth="1.1" opacity="0.45" strokeLinecap="round" />
          </g>
        )}

        {/* Faixa preta tática diagonal limpa e cabelo platinado em curvas fluidas (acabamento liso) */}
        {costume === 'raiden' && (
          <g>
            {/* Sobrancelha expressiva limpa */}
            <path d="M36 41.5 L48.5 43" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" />

            {/* Faixa/tapa-olho tático preto em diagonal (forma única limpa e lisa) */}
            <path d="M37 31 L95 45.5 L93.5 54 L34 36.5 Z" fill="#111827" />

            {/* Cabelo platinado volumoso com curvas Bezier suaves varridas para a esquerda */}
            {/* Volume traseiro em prata suave */}
            <path
              d="M21 43 C17 28, 28 15, 48 13 C65 11, 86 16, 95 29 C98 35, 98 41, 96 46 C87 38, 76 35, 62 34 C46 33, 33 36, 21 43 Z"
              fill="#CBD5E1"
            />
            {/* Franja frontal luminosa em branco-platinado com 3 mechas amplas e limpas */}
            <path
              d="M17 36 C21 21, 36 12, 57 12 C74 12, 88 18, 94 31 C86 28, 79 30, 74 36 C70 28, 62 27, 54 34 C48 26, 38 27, 29 36 C25 32, 21 33, 17 36 Z"
              fill="#F1F5F9"
            />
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
