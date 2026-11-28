import type { CapyCostume } from '../capyTypes';
import type { SkinRenderer } from './originals';

export const COMICS_HEROES_SKINS: Partial<Record<CapyCostume, SkinRenderer>> = {
  heman: () => ({
    back: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Espada do Poder (Power Sword) erguida nas costas */}
        <path d="M84 68 L108 12 L114 15 L91 72 Z" fill="#CBD5E1" stroke="#64748B" strokeWidth="1" />
        <rect x="78" y="65" width="16" height="4.5" rx="1.5" transform="rotate(-24 78 65)" fill="#94A3B8" />
      </g>
    ),
    body: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Arnês cruzado prata/bronze com a Cruz de Ferro vermelha no centro + cinturão de pele */}
        <path d="M36 74 L84 98" stroke="#94A3B8" strokeWidth="6" />
        <path d="M84 74 L36 98" stroke="#94A3B8" strokeWidth="6" />
        <circle cx="60" cy="86" r="7.5" fill="#CBD5E1" stroke="#64748B" strokeWidth="1.2" />
        <path d="M56 86 H64 M60 82 V90" stroke="#DC2626" strokeWidth="3.2" />
        <path d="M31 97 H89 L89 106 C89 108, 83 109, 77 109 H43 C37 109, 31 108, 31 106 Z" fill="#92400E" />
        <rect x="31" y="95" width="58" height="4.5" rx="1.5" fill="#EA580C" />
      </g>
    ),
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Cabelo loiro icônico estilo pajem/chanel do He-Man */}
        <path
          d="M20 50 C19 23, 38 14, 60 14 C82 14, 101 23, 100 50 L92 48 C92 35, 84 31, 60 31 C36 31, 28 35, 28 48 Z"
          fill="#FACC15"
        />
        <path d="M38 20 C52 17, 68 17, 82 22" stroke="#FEF08A" strokeWidth="1.6" fill="none" />
      </g>
    ),
  }),

  shera: () => ({
    back: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Capa vermelha + Espada da Proteção com gema azul */}
        <path d="M24 76 L20 108 H100 L96 76 Z" fill="#DC2626" />
        <path d="M22 40 C17 56, 18 74, 24 86 L31 62 Z" fill="#FACC15" />
        <path d="M98 40 C103 56, 102 74, 96 86 L89 62 Z" fill="#FACC15" />
        <line x1="88" y1="74" x2="110" y2="18" stroke="#E2E8F0" strokeWidth="4" />
        <rect x="81" y="68" width="16" height="4.5" rx="1.5" transform="rotate(-22 81 68)" fill="#FACC15" />
        <circle cx="89" cy="70" r="2.2" fill="#38BDF8" />
      </g>
    ),
    body: (
      <g>
        {/* Túnica branca da She-Ra com detalhes dourados */}
        <path
          d="M32 76 C32 68, 88 68, 88 76 L89 103 C89 107, 84 109, 77 109 H43 C36 109, 31 107, 31 103 Z"
          fill="#F8FAFC"
          stroke="#E2E8F0"
          strokeWidth="0.9"
        />
        <path d="M44 74 L60 88 L76 74 Z" fill="#FACC15" />
        <circle cx="60" cy="80" r="2.5" fill="#38BDF8" />
        <rect x="33" y="93" width="54" height="5" rx="2" fill="#FACC15" />
      </g>
    ),
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Cabelo loiro + tiara dourada alada icônica da She-Ra */}
        <path
          d="M23 43 C24 21, 42 16, 60 16 C78 16, 96 21, 97 43 C87 33, 74 31, 60 31 C46 31, 33 33, 23 43 Z"
          fill="#FACC15"
        />
        {/* Asinhas douradas da tiara com contraste quente */}
        <path d="M27 31 L13 17 L35 24 Z" fill="#F59E0B" stroke="#B45309" strokeWidth="0.9" />
        <path d="M93 31 L107 17 L85 24 Z" fill="#F59E0B" stroke="#B45309" strokeWidth="0.9" />
        <path d="M30 30 Q60 22 90 30 L88 35 Q60 28 32 35 Z" fill="#FACC15" stroke="#B45309" strokeWidth="0.8" />
        <polygon points="60,20 64.5,28 60,34 55.5,28" fill="#38BDF8" stroke="#0369A1" strokeWidth="0.8" />
      </g>
    ),
  }),

  spiderman: () => ({
    body: (
      <g>
        {/* Traje vermelho e azul clássico + aranha preta no peito */}
        <path
          d="M31 76 C31 68, 89 68, 89 76 L90 103 C90 107, 84 109, 77 109 H43 C36 109, 30 107, 30 103 Z"
          fill="#1D4ED8"
        />
        <path d="M40 73 H80 L76 102 H44 Z" fill="#DC2626" />
        {/* Aranha minimalista no peito */}
        <circle cx="60" cy="86" r="3.5" fill="#111827" />
        <path
          d="M52 82 L57 85 L51 87 M52 91 L57 88 M68 82 L63 85 L69 87 M68 91 L63 88"
          stroke="#111827"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </g>
    ),
    head: (
      <g stroke="#111827" strokeWidth="1" opacity="0.45" fill="none">
        {/* Teias sutis na máscara vermelha */}
        <line x1="60" y1="29" x2="60" y2="77" />
        <line x1="28" y1="40" x2="92" y2="66" />
        <line x1="92" y1="40" x2="28" y2="66" />
        <ellipse cx="60" cy="53" rx="22" ry="14" />
      </g>
    ),
    face: (
      /* Lentes brancas angulares com borda preta grossa do Homem-Aranha */
      <g stroke="#111827" strokeWidth="2.6" strokeLinejoin="round">
        <path d="M32 45 C36 40, 49 41, 53 50 C46 54, 35 52, 32 45 Z" fill="#FFFFFF" />
        <path d="M88 45 C84 40, 71 41, 67 50 C74 54, 85 52, 88 45 Z" fill="#FFFFFF" />
      </g>
    ),
  }),

  batman: () => ({
    back: (
      <g>
        {/* Capa preta recortada de morcego */}
        <path d="M24 76 L17 108 L34 103 L48 108 L60 104 L72 108 L86 103 L103 108 L96 76 Z" fill="#111827" />
      </g>
    ),
    body: (
      <g>
        {/* Armadura cinza-grafite + emblema amarelo oval do Batman + cinto de utilidades */}
        <path
          d="M31 76 C31 68, 89 68, 89 76 L90 103 C90 107, 84 109, 77 109 H43 C36 109, 30 107, 30 103 Z"
          fill="#334155"
        />
        <ellipse cx="60" cy="84" rx="11" ry="6.5" fill="#FACC15" />
        <path d="M51 84 C54 81, 57 82, 60 80 C63 82, 66 81, 69 84 C66 86, 63 85, 60 87.5 C57 85, 54 86, 51 84 Z" fill="#111827" />
        <rect x="31" y="94" width="58" height="5.5" rx="2" fill="#FACC15" />
        <rect x="55" y="93" width="10" height="7.5" rx="1.5" fill="#CA8A04" />
      </g>
    ),
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Capuz do Batman com orelhas pontudas cobrindo metade superior da cabeça */}
        <path d="M26 32 L28 9 L42 26 Z" fill="#111827" />
        <path d="M94 32 L92 9 L78 26 Z" fill="#111827" />
        <path
          d="M24 55 V40 C24 27, 36 22, 60 22 C84 22, 96 27, 96 40 V55 L84 52 C78 48, 42 48, 36 52 Z"
          fill="#111827"
          stroke="#334155"
          strokeWidth="0.9"
        />
      </g>
    ),
    face: (
      /* Olhos brancos brilhantes do capuz */
      <g fill="#FFFFFF">
        <path d="M36 44 L49 46 L46 49.5 L37 48 Z" />
        <path d="M84 44 L71 46 L74 49.5 L83 48 Z" />
      </g>
    ),
  }),

  superman: () => ({
    back: (
      <g>
        {/* Capa vermelha esvoaçante */}
        <path d="M25 76 L19 108 H101 L95 76 Z" fill="#DC2626" />
      </g>
    ),
    body: (
      <g>
        {/* Uniforme azul-cobalto + escudo S vermelho e amarelo + cinto amarelo */}
        <path
          d="M31 76 C31 68, 89 68, 89 76 L90 103 C90 107, 84 109, 77 109 H43 C36 109, 30 107, 30 103 Z"
          fill="#1D4ED8"
        />
        <polygon points="50,77 70,77 73,83 60,94 47,83" fill="#FACC15" stroke="#DC2626" strokeWidth="2.2" />
        <text
          x="60"
          y="88.5"
          textAnchor="middle"
          fill="#DC2626"
          fontSize="11"
          fontWeight="900"
          fontFamily="system-ui, sans-serif"
        >
          S
        </text>
        <rect x="31" y="96" width="58" height="4.5" rx="1.5" fill="#FACC15" />
        <path d="M31 100.5 H89 L89 104 C89 107.5, 83 109, 77 109 H43 C37 109, 31 107.5, 31 104 Z" fill="#DC2626" />
      </g>
    ),
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Cabelo preto penteado + cachinho clássico em S bem definido na testa */}
        <path
          d="M23 41 C24 20, 43 15, 60 15 C77 15, 96 20, 97 41 C87 31, 74 29, 60 29 C46 29, 33 31, 23 41 Z"
          fill="#111827"
          stroke="#374151"
          strokeWidth="0.8"
        />
        <path d="M40 21 C52 18, 68 18, 80 23" stroke="#374151" strokeWidth="1.4" fill="none" />
        <path d="M58 27 C54 33, 66 36, 59 41" stroke="#111827" strokeWidth="2.8" fill="none" />
      </g>
    ),
  }),

  ironman: () => ({
    body: (
      <g>
        {/* Armadura Mark vermelha e dourada + Reator Arc ciano brilhante */}
        <path
          d="M30 76 C30 68, 90 68, 90 76 L90 103 C90 107, 84 109, 77 109 H43 C36 109, 30 107, 30 103 Z"
          fill="#B91C1C"
        />
        <path d="M37 76 H83 L78 96 H42 Z" fill="#DC2626" />
        <rect x="38" y="97" width="44" height="5" rx="2" fill="#F59E0B" />
        {/* Reator Arc brilhante no peito */}
        <circle cx="60" cy="85" r="7.5" fill="#0EA5E9" opacity="0.35" />
        <circle cx="60" cy="85" r="5" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="2" />
      </g>
    ),
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Capacete vermelho e dourado icônico do Homem de Ferro */}
        <rect x="24" y="26" width="72" height="52" rx="21" fill="#DC2626" />
        {/* Placa facial dourada */}
        <path
          d="M36 33 H84 L88 53 L80 73 H40 L32 53 Z"
          fill="#F59E0B"
          stroke="#991B1B"
          strokeWidth="1.2"
        />
        <path d="M51 30 H69 L66 39 H54 Z" fill="#DC2626" />
        {/* Olhos brilhantes em fenda ciano + linha da boca metálica */}
        <rect x="38" y="45" width="14" height="4.8" rx="2" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="1.2" />
        <rect x="68" y="45" width="14" height="4.8" rx="2" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="1.2" />
        <path d="M48 64 H72" stroke="#991B1B" strokeWidth="2" />
      </g>
    ),
  }),

  hulk: () => ({
    body: (
      <g>
        {/* Detalhes musculosos sutis + bermuda roxa rasgada icônica do Hulk */}
        <path d="M46 82 Q60 87 74 82" stroke="#1B5E20" strokeWidth="2" strokeLinecap="round" fill="none" />
        <path
          d="M30 93 H90 L89 106 L81 103 L74 108 L65 104 L55 108 L46 103 L38 108 L31 105 Z"
          fill="#7E22CE"
        />
      </g>
    ),
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Cabelo grosso bagunçado preto/verde-escuro do Hulk */}
        <path
          d="M22 41 C22 22, 40 16, 60 16 C80 16, 98 22, 98 41 L88 33 L79 38 L70 30 L60 36 L50 30 L41 38 L32 33 Z"
          fill="#14532D"
        />
      </g>
    ),
    face: (
      /* Sobrancelhas ferozes do Hulk */
      <g stroke="#14532D" strokeWidth="2.4" strokeLinecap="round">
        <path d="M36 40 L49 43.5" />
        <path d="M84 40 L71 43.5" />
      </g>
    ),
  }),

  strange: (_mood, animate) => ({
    back: (
      <g>
        {/* Manto da Levitação vermelho com gola alta e borda dourada */}
        <path d="M18 48 L36 70 L23 108 H97 L84 70 L102 48 L82 64 H38 Z" fill="#B91C1C" stroke="#F59E0B" strokeWidth="1.4" />
        {/* Mandala mágica dourada flutuando ao lado */}
        <g className={animate ? 'capy-sparkle' : ''} stroke="#F59E0B" fill="none">
          <circle cx="105" cy="84" r="9" strokeWidth="1.6" />
          <rect x="99.5" y="78.5" width="11" height="11" transform="rotate(45 105 84)" strokeWidth="1.1" />
        </g>
      </g>
    ),
    body: (
      <g>
        {/* Túnica azul de Mago Supremo + Olho de Agamotto dourado */}
        <path
          d="M32 76 C32 68, 88 68, 88 76 L89 103 C89 107, 84 109, 77 109 H43 C36 109, 31 107, 31 103 Z"
          fill="#1E3A8A"
        />
        <path d="M44 74 L60 88 L76 74" stroke="#F59E0B" strokeWidth="2" fill="none" />
        <circle cx="60" cy="84" r="4.5" fill="#F59E0B" />
        <circle cx="60" cy="84" r="2.2" fill="#22C55E" />
      </g>
    ),
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Cabelo preto com têmporas grisalhas características do Doutor Estranho */}
        <path
          d="M24 41 C25 20, 44 15, 60 15 C76 15, 95 20, 96 41 C86 31, 74 30, 60 30 C46 30, 34 31, 24 41 Z"
          fill="#18181B"
        />
        <path d="M24 35 C27 30, 32 29, 36 33 L31 40 Z" fill="#E2E8F0" />
        <path d="M96 35 C93 30, 88 29, 84 33 L89 40 Z" fill="#E2E8F0" />
      </g>
    ),
    face: (
      /* Cavanhaque estiloso do Doutor Estranho */
      <path d="M54 71 Q60 75 66 71" stroke="#18181B" strokeWidth="2.4" strokeLinecap="round" fill="none" />
    ),
  }),

  doom: () => ({
    back: (
      <g>
        {/* Capa verde-esmeralda escura do Doutor Destino */}
        <path d="M23 76 L18 108 H102 L97 76 Z" fill="#166534" />
      </g>
    ),
    body: (
      <g>
        {/* Armadura de aço + túnica verde + medalhões dourados gêmeos da capa */}
        <path
          d="M31 76 C31 68, 89 68, 89 76 L90 103 C90 107, 84 109, 77 109 H43 C36 109, 30 107, 30 103 Z"
          fill="#64748B"
        />
        <path d="M42 74 H78 L75 107 H45 Z" fill="#166534" />
        <circle cx="42" cy="78" r="4" fill="#FACC15" stroke="#A16207" strokeWidth="1" />
        <circle cx="78" cy="78" r="4" fill="#FACC15" stroke="#A16207" strokeWidth="1" />
        <line x1="46" y1="78" x2="74" y2="78" stroke="#FACC15" strokeWidth="1.6" />
        <rect x="33" y="94" width="54" height="5" rx="2" fill="#78350F" />
      </g>
    ),
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Capuz verde-escuro + máscara de aço do Doutor Destino */}
        <path
          d="M19 58 C17 25, 36 13, 60 13 C84 13, 103 25, 101 58 L95 72 C95 45, 86 27, 60 27 C34 27, 25 45, 25 72 Z"
          fill="#166534"
        />
        <rect x="29" y="31" width="62" height="44" rx="16" fill="#94A3B8" stroke="#475569" strokeWidth="1.2" />
        {/* Olhos sombreados da máscara + grade de ferro da boca */}
        <path d="M36 44 L51 46 L49 51 L38 50 Z" fill="#0F172A" />
        <path d="M84 44 L69 46 L71 51 L82 50 Z" fill="#0F172A" />
        <circle cx="44" cy="47.5" r="1.5" fill="#F8FAFC" />
        <circle cx="76" cy="47.5" r="1.5" fill="#F8FAFC" />
        <rect x="44" y="61" width="32" height="9" rx="3" fill="#475569" />
        <line x1="51" y1="62" x2="51" y2="69" stroke="#CBD5E1" strokeWidth="1.5" />
        <line x1="57" y1="62" x2="57" y2="69" stroke="#CBD5E1" strokeWidth="1.5" />
        <line x1="63" y1="62" x2="63" y2="69" stroke="#CBD5E1" strokeWidth="1.5" />
        <line x1="69" y1="62" x2="69" y2="69" stroke="#CBD5E1" strokeWidth="1.5" />
      </g>
    ),
  }),

  fate: () => ({
    back: (
      <g>
        {/* Capa dourada do Senhor Destino */}
        <path d="M24 76 L19 108 H101 L96 76 Z" fill="#EAB308" />
      </g>
    ),
    body: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Traje azul-royal com colar dourado e símbolo Ankh luminoso */}
        <path
          d="M31 76 C31 68, 89 68, 89 76 L90 103 C90 107, 84 109, 77 109 H43 C36 109, 30 107, 30 103 Z"
          fill="#1D4ED8"
        />
        <path d="M36 73 Q60 84 84 73 L80 80 Q60 90 40 80 Z" fill="#FACC15" />
        {/* Símbolo Ankh dourado no peito */}
        <circle cx="60" cy="87" r="3.5" stroke="#FEF08A" strokeWidth="2.2" fill="none" />
        <line x1="60" y1="90.5" x2="60" y2="101" stroke="#FEF08A" strokeWidth="2.2" />
        <line x1="54.5" y1="94" x2="65.5" y2="94" stroke="#FEF08A" strokeWidth="2.2" />
      </g>
    ),
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Elmo Dourado de Nabu (Senhor Destino) com crista central e olhos brancos brilhantes */}
        <path d="M56 10 L64 10 L63 29 H57 Z" fill="#FACC15" />
        <rect x="24" y="25" width="72" height="52" rx="22" fill="#EAB308" stroke="#FEF08A" strokeWidth="1.2" />
        <path d="M60 25 V75" stroke="#CA8A04" strokeWidth="2" />
        <path d="M36 45 L51 47 L48 51.5 L37 50 Z" fill="#FFFFFF" />
        <path d="M84 45 L69 47 L72 51.5 L83 50 Z" fill="#FFFFFF" />
      </g>
    ),
  }),

  lobo: (mood) => ({
    back: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Juba negra heavy-metal + gancho com corrente metálica */}
        <path d="M22 36 C12 46, 12 64, 22 76 L31 58 Z" fill="#111827" />
        <path d="M98 36 C108 46, 108 64, 98 76 L89 58 Z" fill="#111827" />
        <path d="M95 86 C106 86, 112 76, 108 66 C106 62, 101 63, 101 67" stroke="#94A3B8" strokeWidth="3" fill="none" />
      </g>
    ),
    body: (
      <g>
        {/* Colete preto de motoqueiro com tachas metálicas e cinto */}
        <path
          d="M31 76 C31 68, 89 68, 89 76 L90 103 C90 107, 84 109, 77 109 H43 C36 109, 30 107, 30 103 Z"
          fill="#18181B"
          stroke="#3F3F46"
          strokeWidth="0.9"
        />
        <path d="M51 74 H69 V96 H51 Z" fill="#CBD5E1" />
        <circle cx="44" cy="80" r="1.5" fill="#CBD5E1" />
        <circle cx="44" cy="87" r="1.5" fill="#CBD5E1" />
        <circle cx="76" cy="80" r="1.5" fill="#CBD5E1" />
        <circle cx="76" cy="87" r="1.5" fill="#CBD5E1" />
        <rect x="32" y="94" width="56" height="5" rx="2" fill="#334155" />
        <circle cx="60" cy="96.5" r="3" fill="#E2E8F0" />
      </g>
    ),
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Cabelo preto selvagem do Lobo */}
        <path
          d="M19 42 L20 23 L32 25 L39 13 L51 21 L60 11 L69 21 L81 13 L88 25 L100 23 L101 42 L89 34 L77 37 L60 31 L43 37 L31 34 Z"
          fill="#111827"
        />
      </g>
    ),
    face: (
      /* Pintura preta pontuda ao redor dos olhos vermelhos do Lobo */
      <g>
        <path d="M34 42 L51 45 L46 53 L36 51 Z" fill="#111827" />
        <path d="M86 42 L69 45 L74 53 L84 51 Z" fill="#111827" />
        {mood !== 'celebrating' && (
          <>
            <circle cx="43" cy="47" r="2.4" fill="#DC2626" />
            <circle cx="77" cy="47" r="2.4" fill="#DC2626" />
          </>
        )}
      </g>
    ),
  }),

  greenlantern: (_mood, animate) => ({
    body: (
      <g>
        {/* Uniforme preto e verde-esmeralda com o emblema da Tropa dos Lanternas Verdes */}
        <path
          d="M31 76 C31 68, 89 68, 89 76 L90 103 C90 107, 84 109, 77 109 H43 C36 109, 30 107, 30 103 Z"
          fill="#111827"
        />
        <path d="M40 73 H80 L76 98 H44 Z" fill="#16A34A" />
        <circle cx="60" cy="85" r="8" fill="#FFFFFF" />
        <circle cx="60" cy="85" r="3.6" stroke="#16A34A" strokeWidth="2.1" fill="none" />
        <line x1="54.5" y1="80.5" x2="65.5" y2="80.5" stroke="#16A34A" strokeWidth="1.9" strokeLinecap="round" />
        <line x1="54.5" y1="89.5" x2="65.5" y2="89.5" stroke="#16A34A" strokeWidth="1.9" strokeLinecap="round" />
        {/* Brilho esmeralda do anel energético */}
        <circle cx="84" cy="94" r="5" fill="#4ADE80" opacity="0.4" className={animate ? 'capy-sparkle' : ''} />
      </g>
    ),
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Cabelo castanho penteado do Hal Jordan */}
        <path
          d="M24 40 C26 20, 44 15, 60 15 C76 15, 94 20, 96 40 C86 31, 74 29, 60 29 C46 29, 34 31, 24 40 Z"
          fill="#5C3A21"
        />
      </g>
    ),
    face: (
      /* Máscara dominó verde-esmeralda sobre os olhos */
      <g>
        <path
          d="M31 44 C36 40, 48 41, 56 45 H64 C72 41, 84 40, 89 44 L87 51 C81 53, 71 52, 65 49 H55 C49 52, 39 53, 33 51 Z"
          fill="#16A34A"
        />
        <circle cx="43" cy="47" r="3" fill="#FFFFFF" />
        <circle cx="77" cy="47" r="3" fill="#FFFFFF" />
      </g>
    ),
  }),
};
