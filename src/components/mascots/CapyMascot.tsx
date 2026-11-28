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
        : costume === 'neo' || costume === 'dexter'
          ? '#18181B'
          : '#8D6040';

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
        </g>
      )}

      {costume === 'raiden' && (
        <g strokeLinejoin="round" strokeLinecap="round">
          {/* High-Frequency Katana (HF Blade — MGR:R) com faísca elétrica azul polida */}
          <path d="M84 68 L111 10 L116 13 L91 71 Z" fill="#1E293B" />
          <path d="M89 69 L114 12 L116.2 13.5 L92 71 Z" fill="#E2E8F0" />
          {/* Raio elétrico ciano-azul nítido percorrendo a lâmina */}
          <path
            d="M93 61 L99 53 L97 50 L105 39 L103 36 L112 21"
            stroke="#38BDF8"
            strokeWidth="1.7"
            fill="none"
            className={animate ? 'capy-sparkle' : ''}
          />
          <path
            d="M94 60 L99 53 L105 39 L112 21"
            stroke="#E0F2FE"
            strokeWidth="0.9"
            fill="none"
          />
          {/* Guarda tática angular (tsuba) e punho */}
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
          {/* Mechas longas e bagunçadas do cabelo platinado esvoaçando para a esquerda (MGR:R) */}
          <path
            d="M36 22 C23 18, 13 24, 7 34 C16 33, 21 34, 24 37 C14 39, 9 45, 8 53 C16 50, 22 49, 27 49 C18 54, 15 60, 17 67 C24 62, 29 58, 33 52 Z"
            fill="#94A3B8"
          />
          <path
            d="M37 24 C25 22, 16 27, 11 35 C19 34, 25 35, 29 38 C20 41, 15 46, 13 52 C21 49, 27 48, 31 48 Z"
            fill="#CBD5E1"
          />
          {/* Mechas curtas traseiras à direita */}
          <path
            d="M88 26 C97 24, 102 31, 103 40 C98 38, 94 39, 92 43 C97 45, 99 51, 96 58 L90 48 Z"
            fill="#94A3B8"
          />
          {/* Aletas duplas pontudas nos ombros (sem borda subpixel serrilhada) */}
          <path d="M25 78 L18 65 L29 72 Z" fill="#1E293B" />
          <path d="M31 73 L26 63 L36 70 Z" fill="#475569" />
          <path d="M95 78 L102 65 L91 72 Z" fill="#1E293B" />
          <path d="M89 73 L94 63 L84 70 Z" fill="#475569" />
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
        <g strokeLinejoin="round" strokeLinecap="round">
          {/* Camiseta Henley verde-oliva escura (referência Dexter Morgan) */}
          <path
            d="M31 76 C31 68, 89 68, 89 76 L89 98 H31 Z"
            fill="#4A4B3E"
          />
          {/* Calça cáqui-oliva e botas escuras discretas */}
          <path
            d="M31 97 H89 L89.5 103 C89.5 106.5, 84 109, 77 109 H43 C36 109, 30.5 106.5, 30.5 103 Z"
            fill="#7D8168"
          />
          <rect x="35" y="104.5" width="16" height="4.8" rx="2.4" fill="#27272A" />
          <rect x="69" y="104.5" width="16" height="4.8" rx="2.4" fill="#27272A" />
          {/* Gola V discreta + carcela Henley com 3 botões */}
          <path d="M54 71 L60 77.5 L66 71 Z" fill="#C69C78" />
          <path d="M56.5 76 H63.5 V88.5 H56.5 Z" fill="#37382E" />
          <circle cx="60" cy="79.5" r="1.25" fill="#E5E5DC" />
          <circle cx="60" cy="83.5" r="1.25" fill="#E5E5DC" />
          <circle cx="60" cy="87" r="1.15" fill="#E5E5DC" />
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
        <g strokeLinejoin="round" strokeLinecap="round">
          {/* Corpo Cyborg Customizado MGR:R — base carbono escuro com contorno limpo */}
          <path
            d="M28 76 C28 68, 92 68, 92 76 L91 103 C91 107, 85 109, 77 109 H43 C35 109, 29 107, 29 103 Z"
            fill="#0F172A"
            stroke="#334155"
            strokeWidth="1.1"
          />
          {/* Costelas mecânicas metálicas centrais bem definidas e espaçadas */}
          <g stroke="#64748B" strokeWidth="1.7" strokeLinecap="round">
            <line x1="46" y1="90.5" x2="74" y2="90.5" />
            <line x1="47.5" y1="95.2" x2="72.5" y2="95.2" />
            <line x1="49" y1="100" x2="71" y2="100" />
            <line x1="51.5" y1="104.5" x2="68.5" y2="104.5" />
          </g>
          {/* Ombreiras blindadas angulares com brilho metálico limpo */}
          <path d="M26 78 C28 70, 41 69, 45 76 L41 87 L27 85 Z" fill="#1E293B" />
          <path d="M29 75.5 C33.5 72.5, 39 72.5, 43 76" stroke="#CBD5E1" strokeWidth="1.3" fill="none" />
          <path d="M94 78 C92 70, 79 69, 75 76 L79 87 L93 85 Z" fill="#1E293B" />
          <path d="M91 75.5 C86.5 72.5, 81 72.5, 77 76" stroke="#CBD5E1" strokeWidth="1.3" fill="none" />
          {/* Colarinho cibernético em Y + placa peitoral assimétrica de titânio */}
          <path d="M41 75 L56 81 L60 88 L64 81 L79 75 L77 84 L64 90 L60 95 L56 90 L43 84 Z" fill="#334155" />
          {/* Placa assimétrica de titânio escovado no peito */}
          <path d="M66 83 L86 78 L88 94 L70 98 Z" fill="#475569" />
          <path d="M76 80.5 L85 78.5 L86.5 87 L78 89 Z" fill="#94A3B8" opacity="0.55" />
          <circle cx="71.5" cy="87" r="1.5" fill="#0F172A" />
          <circle cx="76" cy="91.5" r="1.4" fill="#0F172A" />
          {/* Fivela metálica central em aço escovado */}
          <path d="M57 82 H63 L62 93 L60 96 L58 93 Z" fill="#CBD5E1" />
          <line x1="60" y1="84.5" x2="60" y2="92" stroke="#334155" strokeWidth="1.2" />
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
          {costume === 'dexter' ? (
            /* Pose da referência: patinha esquerda com luva preta segurando a seringa verde + patinha direita enluvada */
            <g strokeLinejoin="round" strokeLinecap="round">
              {/* Manga Henley esquerda levantada + seringa com líquido verde */}
              <g transform="translate(21, 82) rotate(-32)">
                {/* Êmbolo traseiro */}
                <rect x="-3" y="8" width="6" height="1.8" rx="0.8" fill="#94A3B8" />
                <rect x="-1.2" y="3" width="2.4" height="5.5" fill="#CBD5E1" />
                {/* Corpo da seringa (vidro claro + líquido verde brilhante) */}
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
                {/* Bico e agulha fina apontada para cima */}
                <rect x="-1.4" y="-13.5" width="2.8" height="2.6" rx="0.6" fill="#94A3B8" />
                <line x1="0" y1="-13.5" x2="0" y2="-19.5" stroke="#CBD5E1" strokeWidth="1.3" />
              </g>
              {/* Patinha esquerda com luva preta segurando a seringa */}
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
              {/* Patinha direita com luva preta apoiada */}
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
          ) : (
            <>
              <rect x="31" y="87" width="10" height="16" rx="5" fill={pawFill} />
              <rect x="79" y="87" width="10" height="16" rx="5" fill={pawFill} />
            </>
          )}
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

        {/* Mandíbula cibernética detalhada e suportes laterais nas bochechas (MGR:R polido) */}
        {costume === 'raiden' && (
          <g strokeLinejoin="round" strokeLinecap="round">
            {/* Suportes laterais blindados descendo das têmporas até a mandíbula */}
            <path d="M23 45 L30 46 L33 62 L46 71 L43 77 L28 69 L23 55 Z" fill="#1E293B" />
            <path d="M97 45 L90 46 L87 62 L74 71 L77 77 L92 69 L97 55 Z" fill="#1E293B" />
            <path d="M26 52 L29 63 L39 70" stroke="#94A3B8" strokeWidth="1.2" fill="none" />
            <path d="M94 52 L91 63 L81 70" stroke="#94A3B8" strokeWidth="1.2" fill="none" />
            {/* Placa de aço escovado do queixo com ranhuras nítidas */}
            <path d="M44 69 C51 72, 69 72, 76 69 L73 79 C66 81.5, 54 81.5, 47 79 Z" fill="#94A3B8" />
            <path d="M47.5 70.8 C54 73, 66 73, 72.5 70.8 L70.2 78 C64 79.8, 56 79.8, 49.8 78 Z" fill="#CBD5E1" />
            {/* 4 ranhuras verticais bem definidas (sem borrar em tamanhos menores) */}
            <g stroke="#1E293B" strokeWidth="1.4" strokeLinecap="round">
              <line x1="53" y1="72.8" x2="53.5" y2="77.6" />
              <line x1="57.7" y1="73.2" x2="57.9" y2="78.2" />
              <line x1="62.3" y1="73.2" x2="62.1" y2="78.2" />
              <line x1="67" y1="72.8" x2="66.5" y2="77.6" />
            </g>
            {/* Dobradiças das têmporas */}
            <circle cx="26.5" cy="49" r="1.6" fill="#CBD5E1" />
            <circle cx="93.5" cy="49" r="1.6" fill="#CBD5E1" />
          </g>
        )}

        {/* Cabelo bagunçado icônico de Hogwarts e cicatriz do Harry */}
        {costume === 'harry' && (
          <g strokeLinejoin="round" strokeLinecap="round">
            <path
              d="M23 42 C24 22, 41 15, 59 16 C77 16, 93 23, 97 42 L91 35 L85 40 L77 30 L68 37 L59 27 L49 36 L40 29 L31 38 Z"
              fill="#18181B"
              stroke="#3F3F46"
              strokeWidth="0.9"
            />
            <path
              d="M37 22 C49 18, 66 18, 79 24"
              stroke="#3F3F46"
              strokeWidth="1.5"
              fill="none"
            />
            {/* Cicatriz dourada discreta visível na testa */}
            <path
              d="M68 33.5 L65.5 37.8 L68.5 37.8 L66 42"
              stroke="#F59E0B"
              strokeWidth="1.7"
            />
          </g>
        )}

        {/* Boné vermelho do Mario (com M icônico + costeletas/cabelo castanho sob a aba) */}
        {costume === 'mario' && (
          <g>
            {/* Cabelo e costeletas características do Mario saindo por baixo do boné */}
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

        {/* Cabelo escuro repartido e levemente desfiado do Neo (Matrix) */}
        {costume === 'neo' && (
          <g strokeLinejoin="round" strokeLinecap="round">
            <path
              d="M24 42 C24 21, 44 16, 61 17 C78 17, 95 23, 96 42 C91 34, 83 32, 74 33 C65 34, 57 31, 48 33 C39 34, 31 35, 24 42 Z"
              fill="#18181B"
              stroke="#3F3F46"
              strokeWidth="0.9"
            />
            {/* Costeletas curtas enquadrando os óculos escuros */}
            <path d="M24 39 L28 38 L27 46 L24 45 Z" fill="#18181B" />
            <path d="M96 39 L92 38 L93 46 L96 45 Z" fill="#18181B" />
            <path
              d="M40 22 C53 19, 69 20, 82 26"
              stroke="#52525B"
              strokeWidth="1.5"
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

        {/* Cabelo castanho repartido de lado do Dexter (referência Funko + série) */}
        {costume === 'dexter' && (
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
        )}

        {/* Capuz Jedi completo com cabelo varrido e trancinha Padawan */}
        {costume === 'jedi' && (
          <g strokeLinejoin="round" strokeLinecap="round">
            {/* Cabelo castanho-dourado estilo Luke/Obi-Wan aparecendo sob o capuz */}
            <path
              d="M29 39 C33 27, 48 24, 62 25 C75 26, 87 30, 91 39 C81 33, 71 34, 60 32 C49 34, 38 34, 29 39 Z"
              fill="#8D5B34"
            />
            <path d="M44 28 C55 26, 68 27, 78 31" stroke="#B07A4B" strokeWidth="1.3" fill="none" />
            {/* Capuz Jedi amplo emoldurando o topo e as laterais do rosto */}
            <path
              d="M20 56 C18 27, 36 14, 60 14 C84 14, 102 27, 100 56 L94 64 C94 42, 86 27, 60 27 C34 27, 26 42, 26 64 Z"
              fill="#5C4033"
            />
            <path
              d="M25 53 C25 32, 40 21, 60 21 C80 21, 95 32, 95 53"
              stroke="#7A5643"
              strokeWidth="1.6"
              fill="none"
            />
            {/* Trancinha clássica Padawan caindo à direita com prendedor metálico */}
            <path d="M89 56 Q91 65 89 75" stroke="#8D5B34" strokeWidth="2.8" fill="none" />
            <line x1="87.5" y1="68" x2="91.2" y2="68" stroke="#F59E0B" strokeWidth="1.6" />
          </g>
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

        {/* Faixa preta tática diagonal e cabelo platinado bagunçado/repicado do Raiden (MGR:R polido) */}
        {costume === 'raiden' && (
          <g strokeLinejoin="round" strokeLinecap="round">
            {/* Sobrancelha determinada acima do olho vermelho */}
            <path d="M36 41.5 L49 43.2" stroke="#1E293B" strokeWidth="2" />

            {/* Faixa/tapa-olho tático preto em DIAGONAL (limpo e definido) */}
            <path d="M36 31 L95 45 L93 54.5 L33 36.5 Z" fill="#0F172A" />
            <path d="M48 36.5 L88 47" stroke="#273549" strokeWidth="1.4" />

            {/* Cabelo platinado volumoso, bagunçado e repicado varrido para cima/esquerda */}
            {/* Camada intermediária cinza-prata */}
            <path
              d="M21 44 C15 30, 22 14, 41 10 C37 16, 42 15, 51 8 C54 14, 62 12, 71 11 C67 16, 76 16, 86 18 C95 23, 99 33, 98 46 L91 37 L84 42 L77 33 L66 39 L57 29 L46 37 L38 29 L29 39 Z"
              fill="#CBD5E1"
            />
            {/* Camada superior branco-platinado com pontas repicadas esvoaçantes */}
            <path
              d="M15 35 C18 22, 29 13, 44 10 C42 17, 50 14, 59 10 C60 16, 70 15, 81 19 C90 24, 94 31, 93 39 L85 33 L77 37 L69 29 L59 36 L50 26 L39 34 L31 28 L23 36 Z"
              fill="#F1F5F9"
            />
            {/* Brilho suave nas mechas (traços mais fluidos e nítidos, sem ruído subpixel) */}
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
      </g>
    </svg>
  );
}
