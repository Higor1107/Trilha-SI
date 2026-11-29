import type { CapyCostume } from '../capyTypes';
import type { SkinRenderer } from './originals';

export const COMICS_HEROES_SKINS: Partial<Record<CapyCostume, SkinRenderer>> = {
  heman: () => ({
    back: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Cabelo loiro em corte chanel guerreiro volumoso descendo atrás das bochechas */}
        <path d="M23 36 C14 46, 14 61, 22 68 L30 57 L29 40 Z" fill="#EAB308" stroke="#CA8A04" strokeWidth="0.9" />
        <path d="M97 36 C106 46, 106 61, 98 68 L90 57 L91 40 Z" fill="#EAB308" stroke="#CA8A04" strokeWidth="0.9" />
        {/* Espada do Poder (Power Sword) erguida nas costas */}
        <path d="M84 68 L108 12 L114 15 L91 72 Z" fill="#E2E8F0" stroke="#64748B" strokeWidth="1" />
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
    paws: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Braços musculosos expostos + braceletes metálicos/alaranjados clássicos do He-Man */}
        <rect x="26.5" y="79" width="11" height="24" rx="5.5" fill="#A47551" stroke="#6E4A2E" strokeWidth="0.8" />
        <rect x="82.5" y="79" width="11" height="24" rx="5.5" fill="#A47551" stroke="#6E4A2E" strokeWidth="0.8" />
        <rect x="26" y="88.5" width="12" height="6.2" rx="2" fill="#EA580C" stroke="#9A3412" strokeWidth="0.8" />
        <rect x="82" y="88.5" width="12" height="6.2" rx="2" fill="#EA580C" stroke="#9A3412" strokeWidth="0.8" />
        <line x1="27.5" y1="91.6" x2="36.5" y2="91.6" stroke="#FACC15" strokeWidth="1.4" />
        <line x1="83.5" y1="91.6" x2="92.5" y2="91.6" stroke="#FACC15" strokeWidth="1.4" />
      </g>
    ),
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Cabelo loiro icônico estilo pajem/chanel em camadas com franja desfiada do He-Man */}
        <path
          d="M18 52 C17 24, 36 13, 60 13 C84 13, 103 24, 102 52 L93 51 C93 40, 88 34, 80 33 L74 37 L67 31 L60 36 L53 31 L46 37 L40 33 C32 34, 27 40, 27 51 Z"
          fill="#FACC15"
          stroke="#CA8A04"
          strokeWidth="0.9"
        />
        {/* Camadas e mechas douradas para dar volume real de cabelo (sem aspecto de capacete) */}
        <path d="M35 20 C49 16, 71 16, 85 20" stroke="#FEF08A" strokeWidth="1.8" fill="none" />
        <path d="M26 30 C23 36, 22 43, 23 49 M94 30 C97 36, 98 43, 97 49" stroke="#CA8A04" strokeWidth="1.2" fill="none" />
        <path d="M46 24 L44 33 M60 22 V33 M74 24 L76 33" stroke="#EAB308" strokeWidth="1.2" fill="none" />
      </g>
    ),
  }),

  shera: () => ({
    back: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Capa real carmesim esvoaçante */}
        <path d="M22 75 L16 108 H104 L98 75 Z" fill="#DC2626" stroke="#991B1B" strokeWidth="0.9" />
        <path d="M27 80 L23 106 M93 80 L97 106" stroke="#B91C1C" strokeWidth="1.4" />
        {/* Cabelo loiro longo, volumoso e ondulado caindo pelas costas */}
        <path d="M23 36 C12 52, 13 76, 22 93 L33 74 L31 44 Z" fill="#FACC15" stroke="#CA8A04" strokeWidth="0.8" />
        <path d="M97 36 C108 52, 107 76, 98 93 L87 74 L89 44 Z" fill="#FACC15" stroke="#CA8A04" strokeWidth="0.8" />
        <path d="M20 52 C18 65, 20 77, 25 86 M100 52 C102 65, 100 77, 95 86" stroke="#FEF08A" strokeWidth="1.5" fill="none" />
        {/* Espada da Proteção com guarda alada dourada e gema azul */}
        <line x1="88" y1="73" x2="111" y2="16" stroke="#E2E8F0" strokeWidth="4.2" />
        <path d="M79 65 L99 73 L97 77 L77 69 Z" fill="#FACC15" stroke="#B45309" strokeWidth="0.8" />
        <circle cx="88.5" cy="70.5" r="2.4" fill="#38BDF8" stroke="#0369A1" strokeWidth="0.8" />
      </g>
    ),
    body: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Túnica branca guerreira da She-Ra com corpete dourado alado, gema azul e saia plissada com barra ouro */}
        <path
          d="M31 76 C31 68, 89 68, 89 76 L91 103 C91 107, 84 109, 77 109 H43 C36 109, 29 107, 29 103 Z"
          fill="#FFFFFF"
          stroke="#CBD5E1"
          strokeWidth="0.9"
        />
        {/* Fechos dourados da capa vermelha nos ombros */}
        <circle cx="36" cy="75" r="3" fill="#FACC15" stroke="#B45309" strokeWidth="0.8" />
        <circle cx="84" cy="75" r="3" fill="#FACC15" stroke="#B45309" strokeWidth="0.8" />
        {/* Corpete/peitoral alado dourado clássico da Princesa do Poder */}
        <path
          d="M39 74 L51 79 L60 74 L69 79 L81 74 L75 88 L60 92 L45 88 Z"
          fill="#FACC15"
          stroke="#B45309"
          strokeWidth="0.9"
        />
        <polygon points="60,77.5 64,83 60,88.5 56,83" fill="#38BDF8" stroke="#0369A1" strokeWidth="0.8" />
        {/* Cinturão dourado em V + pregas da saia branca com barra dourada */}
        <path d="M31 92 H89 L88 96.5 L60 100.5 L32 96.5 Z" fill="#F59E0B" stroke="#B45309" strokeWidth="0.8" />
        <line x1="46" y1="98.5" x2="45" y2="107" stroke="#E2E8F0" strokeWidth="1.2" />
        <line x1="60" y1="100.5" x2="60" y2="108" stroke="#E2E8F0" strokeWidth="1.2" />
        <line x1="74" y1="98.5" x2="75" y2="107" stroke="#E2E8F0" strokeWidth="1.2" />
        <path d="M33 107 H87" stroke="#FACC15" strokeWidth="2.1" />
      </g>
    ),
    paws: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Braços com braceletes dourados da She-Ra */}
        <rect x="31" y="87" width="10" height="16" rx="5" fill="#8D6040" />
        <rect x="79" y="87" width="10" height="16" rx="5" fill="#8D6040" />
        <rect x="30.5" y="88" width="11" height="6.5" rx="2" fill="#FACC15" stroke="#B45309" strokeWidth="0.8" />
        <rect x="78.5" y="88" width="11" height="6.5" rx="2" fill="#FACC15" stroke="#B45309" strokeWidth="0.8" />
      </g>
    ),
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Cabelo loiro volumoso com franja repartida elegante moldando o rosto */}
        <path
          d="M21 45 C20 22, 38 14, 60 14 C82 14, 100 22, 99 45 L92 39 C88 33, 80 31, 70 33 L60 28 L50 33 C40 31, 32 33, 28 39 Z"
          fill="#FACC15"
          stroke="#CA8A04"
          strokeWidth="0.8"
        />
        <path d="M35 20 C48 16, 72 16, 85 20" stroke="#FEF08A" strokeWidth="1.7" fill="none" />
        {/* Tiara alada dourada esculpida com penas recortadas e cristal azul central */}
        <path
          d="M28 30 L12 16 L24 20 L16 11 L35 22 Z"
          fill="#F59E0B"
          stroke="#B45309"
          strokeWidth="0.9"
        />
        <path
          d="M92 30 L108 16 L96 20 L104 11 L85 22 Z"
          fill="#F59E0B"
          stroke="#B45309"
          strokeWidth="0.9"
        />
        <path
          d="M28 29 Q60 19 92 29 L90 34 Q60 25 30 34 Z"
          fill="#FACC15"
          stroke="#B45309"
          strokeWidth="0.95"
        />
        <polygon points="60,17 65,25.5 60,32.5 55,25.5" fill="#38BDF8" stroke="#0369A1" strokeWidth="0.9" />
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
    paws: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Braços azuis nos ombros + luvas vermelhas com teias sutis do Homem-Aranha */}
        <rect x="26.5" y="79" width="11" height="12.5" rx="5" fill="#1D4ED8" stroke="#1E3A8A" strokeWidth="0.85" />
        <rect x="82.5" y="79" width="11" height="12.5" rx="5" fill="#1D4ED8" stroke="#1E3A8A" strokeWidth="0.85" />
        <rect x="27" y="88" width="10.5" height="15.5" rx="5.2" fill="#DC2626" stroke="#7F1D1D" strokeWidth="0.9" />
        <rect x="82.5" y="88" width="10.5" height="15.5" rx="5.2" fill="#DC2626" stroke="#7F1D1D" strokeWidth="0.9" />
        <line x1="28.5" y1="93" x2="36" y2="93" stroke="#111827" strokeWidth="0.8" opacity="0.45" />
        <line x1="84" y1="93" x2="91.5" y2="93" stroke="#111827" strokeWidth="0.8" opacity="0.45" />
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
    paws: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Braços da Armadura Mark: bíceps dourado + manoplas vermelhas contornadas com faixa ouro */}
        <rect x="26.5" y="79" width="11" height="12" rx="4.8" fill="#F59E0B" stroke="#991B1B" strokeWidth="0.95" />
        <rect x="82.5" y="79" width="11" height="12" rx="4.8" fill="#F59E0B" stroke="#991B1B" strokeWidth="0.95" />
        <rect x="27" y="88.5" width="10.5" height="15" rx="4.8" fill="#DC2626" stroke="#7F1D1D" strokeWidth="0.95" />
        <rect x="82.5" y="88.5" width="10.5" height="15" rx="4.8" fill="#DC2626" stroke="#7F1D1D" strokeWidth="0.95" />
        <line x1="28.5" y1="94" x2="36" y2="94" stroke="#F59E0B" strokeWidth="1.5" />
        <line x1="84" y1="94" x2="91.5" y2="94" stroke="#F59E0B" strokeWidth="1.5" />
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
    paws: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Braços verdes musculosos e robustos do Hulk */}
        <rect x="25.5" y="78.5" width="12.5" height="25" rx="6" fill="#2E7D32" stroke="#14532D" strokeWidth="1" />
        <rect x="82" y="78.5" width="12.5" height="25" rx="6" fill="#2E7D32" stroke="#14532D" strokeWidth="1" />
        <path d="M28.5 94 H35 M85 94 H91.5" stroke="#1B5E20" strokeWidth="1.1" opacity="0.8" />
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
    paws: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Braços czarnianos branco-acinzentados (colete sem mangas) + luvas pretas de motoqueiro com tachas */}
        <rect x="26.5" y="79" width="11" height="24" rx="5.5" fill="#E2E8F0" stroke="#64748B" strokeWidth="0.9" />
        <rect x="82.5" y="79" width="11" height="24" rx="5.5" fill="#E2E8F0" stroke="#64748B" strokeWidth="0.9" />
        <rect x="26" y="89.5" width="12" height="10.5" rx="3.2" fill="#18181B" stroke="#3F3F46" strokeWidth="0.85" />
        <rect x="82" y="89.5" width="12" height="10.5" rx="3.2" fill="#18181B" stroke="#3F3F46" strokeWidth="0.85" />
        <circle cx="29.8" cy="96.5" r="1.1" fill="#CBD5E1" />
        <circle cx="34.2" cy="96.5" r="1.1" fill="#CBD5E1" />
        <circle cx="85.8" cy="96.5" r="1.1" fill="#CBD5E1" />
        <circle cx="90.2" cy="96.5" r="1.1" fill="#CBD5E1" />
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
      </g>
    ),
    paws: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Mangas pretas do uniforme + luvas verde-esmeralda + anel energético brilhando na mão direita */}
        <rect x="26.5" y="79" width="11" height="12.5" rx="5" fill="#111827" stroke="#374151" strokeWidth="0.9" />
        <rect x="82.5" y="79" width="11" height="12.5" rx="5" fill="#111827" stroke="#374151" strokeWidth="0.9" />
        <rect x="27" y="88.5" width="10.5" height="15" rx="5.2" fill="#16A34A" stroke="#14532D" strokeWidth="0.9" />
        <rect x="82.5" y="88.5" width="10.5" height="15" rx="5.2" fill="#16A34A" stroke="#14532D" strokeWidth="0.9" />
        <circle cx="87.8" cy="98" r="5.2" fill="#4ADE80" opacity="0.45" className={animate ? 'capy-sparkle' : ''} />
        <circle cx="87.8" cy="98" r="2.1" fill="#DCFCE7" stroke="#15803D" strokeWidth="0.8" />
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
