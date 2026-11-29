export type CapyCostume =
  // 8 originais
  | 'classic'
  | 'mario'
  | 'sonic'
  | 'dexter'
  | 'harry'
  | 'raiden'
  | 'neo'
  | 'luke'
  // 15 animes shonen
  | 'itachi'
  | 'naruto'
  | 'kurama'
  | 'luffy'
  | 'zoro'
  | 'sanji'
  | 'chopper'
  | 'edward'
  | 'alphonse'
  | 'asta'
  | 'meliodas'
  | 'kirito'
  | 'natsu'
  | 'midoriya'
  | 'allmight'
  // 5 lendas Dragon Ball & One-Punch Man
  | 'saitama'
  | 'garou'
  | 'goku'
  | 'vegeta'
  | 'piccolo'
  // 5 Jujutsu Kaisen
  | 'itadori'
  | 'nobara'
  | 'megumi'
  | 'gojo'
  | 'sukuna'
  // 5 JoJo's Bizarre Adventure (Partes 2 e 3)
  | 'joseph'
  | 'caesar'
  | 'jotaro'
  | 'dio'
  | 'polnareff'
  // 10 animes seinen / jogos / séries animadas
  | 'loid'
  | 'guts'
  | 'musashi'
  | 'agni'
  | 'dracula'
  | 'shinji'
  | 'asuka'
  | 'david'
  | 'garen'
  | 'yasuo'
  // 12 heróis, quadrinhos e clássicos
  | 'heman'
  | 'shera'
  | 'spiderman'
  | 'batman'
  | 'superman'
  | 'ironman'
  | 'hulk'
  | 'strange'
  | 'doom'
  | 'fate'
  | 'lobo'
  | 'greenlantern';

export type CapyMood = 'idle' | 'thinking' | 'celebrating' | 'encouraging' | 'focused';

export interface CapyPaletteOverride {
  body?: string;
  belly?: string;
  head?: string;
  muzzle?: string;
  ear?: string;
  earInner?: string;
  paw?: string;
  noseColor?: string;
}

export interface CapySkinMeta {
  id: CapyCostume;
  label: string;
  series: string;
  palette?: CapyPaletteOverride;
  hideCheeks?: boolean;
  hideDefaultEyes?: boolean;
  hideDefaultMouth?: boolean;
  hideDefaultEars?: boolean;
  hideDefaultNostrils?: boolean;
}

export const ALL_CAPY_SKINS: CapySkinMeta[] = [
  // Originais (8)
  { id: 'classic', label: 'Capy Clássica', series: 'Trilha SI' },
  { id: 'mario', label: 'Capy Mario', series: 'Super Mario', palette: { paw: '#F8FAFC' }, hideDefaultMouth: true },
  { id: 'sonic', label: 'Capy Sonic', series: 'Sonic', palette: { paw: '#F8FAFC' } },
  { id: 'dexter', label: 'Capy Dexter', series: 'Dexter', palette: { paw: '#18181B' } },
  { id: 'harry', label: 'Capy Harry', series: 'Harry Potter' },
  {
    id: 'raiden',
    label: 'Capy Raiden',
    series: 'Metal Gear Rising',
    palette: { paw: '#334155' },
    hideCheeks: true,
  },
  { id: 'neo', label: 'Capy Neo', series: 'Matrix', palette: { paw: '#18181B' } },
  { id: 'luke', label: 'Capy Luke Skywalker', series: 'Star Wars' },

  // Animes Shonen (15)
  { id: 'itachi', label: 'Capy Itachi', series: 'Naruto', palette: { paw: '#18181B' } },
  { id: 'naruto', label: 'Capy Naruto', series: 'Naruto' },
  {
    id: 'kurama',
    label: 'Capy Kurama',
    series: 'Naruto',
    palette: {
      body: '#EA580C',
      belly: '#FDBA74',
      head: '#F97316',
      muzzle: '#FB923C',
      ear: '#C2410C',
      earInner: '#FED7AA',
      paw: '#9A3412',
    },
    hideDefaultEars: true,
  },
  { id: 'luffy', label: 'Capy Luffy', series: 'One Piece' },
  { id: 'zoro', label: 'Capy Zoro', series: 'One Piece' },
  { id: 'sanji', label: 'Capy Sanji', series: 'One Piece', palette: { paw: '#18181B' } },
  {
    id: 'chopper',
    label: 'Capy Chopper',
    series: 'One Piece',
    palette: { noseColor: '#1D4ED8' },
  },
  { id: 'edward', label: 'Capy Edward Elric', series: 'Fullmetal Alchemist', palette: { paw: '#94A3B8' } },
  {
    id: 'alphonse',
    label: 'Capy Alphonse',
    series: 'Fullmetal Alchemist',
    palette: {
      body: '#64748B',
      belly: '#94A3B8',
      head: '#94A3B8',
      muzzle: '#64748B',
      paw: '#475569',
    },
    hideCheeks: true,
    hideDefaultEars: true,
    hideDefaultEyes: true,
    hideDefaultMouth: true,
    hideDefaultNostrils: true,
  },
  { id: 'asta', label: 'Capy Asta', series: 'Black Clover', palette: { paw: '#18181B' } },
  { id: 'meliodas', label: 'Capy Meliodas', series: 'Nanatsu no Taizai' },
  { id: 'kirito', label: 'Capy Kirito', series: 'Sword Art Online', palette: { paw: '#18181B' } },
  { id: 'natsu', label: 'Capy Natsu', series: 'Fairy Tail' },
  { id: 'midoriya', label: 'Capy Midoriya', series: 'My Hero Academia', palette: { paw: '#F8FAFC' } },
  {
    id: 'allmight',
    label: 'Capy All Might',
    series: 'My Hero Academia',
    palette: { paw: '#FACC15' },
    hideDefaultMouth: true,
  },

  // Dragon Ball & One-Punch Man (5)
  {
    id: 'saitama',
    label: 'Capy Saitama',
    series: 'One-Punch Man',
    palette: { paw: '#DC2626' },
    hideDefaultEyes: true,
    hideDefaultMouth: true,
  },
  { id: 'garou', label: 'Capy Garou', series: 'One-Punch Man', hideCheeks: true },
  { id: 'goku', label: 'Capy Goku', series: 'Dragon Ball' },
  {
    id: 'vegeta',
    label: 'Capy Vegeta',
    series: 'Dragon Ball',
    palette: { paw: '#F8FAFC' },
    hideCheeks: true,
  },
  {
    id: 'piccolo',
    label: 'Capy Piccolo',
    series: 'Dragon Ball',
    palette: {
      body: '#4CAF50',
      belly: '#66BB6A',
      head: '#4CAF50',
      muzzle: '#388E3C',
      ear: '#388E3C',
      earInner: '#2E7D32',
      paw: '#4CAF50',
    },
    hideCheeks: true,
    hideDefaultEars: true,
  },

  // Jujutsu Kaisen (5)
  { id: 'itadori', label: 'Capy Yuji Itadori', series: 'Jujutsu Kaisen' },
  { id: 'nobara', label: 'Capy Nobara Kugisaki', series: 'Jujutsu Kaisen' },
  { id: 'megumi', label: 'Capy Megumi Fushiguro', series: 'Jujutsu Kaisen', hideCheeks: true },
  {
    id: 'gojo',
    label: 'Capy Satoru Gojo',
    series: 'Jujutsu Kaisen',
    palette: { paw: '#18181B' },
    hideDefaultEyes: true,
    hideCheeks: true,
  },
  { id: 'sukuna', label: 'Capy Ryomen Sukuna', series: 'Jujutsu Kaisen', hideCheeks: true },

  // JoJo's Bizarre Adventure — Partes 2 e 3 (5)
  { id: 'joseph', label: 'Capy Joseph Joestar', series: "JoJo's Bizarre Adventure" },
  { id: 'caesar', label: 'Capy Caesar Zeppeli', series: "JoJo's Bizarre Adventure" },
  {
    id: 'jotaro',
    label: 'Capy Jotaro Kujo',
    series: "JoJo's Bizarre Adventure",
    palette: { paw: '#18181B' },
    hideCheeks: true,
  },
  {
    id: 'dio',
    label: 'Capy Dio Brando',
    series: "JoJo's Bizarre Adventure",
    palette: { paw: '#FACC15' },
    hideCheeks: true,
  },
  { id: 'polnareff', label: 'Capy Polnareff', series: "JoJo's Bizarre Adventure", hideCheeks: true },

  // Seinen, Cyberpunk & Jogos (10)
  { id: 'loid', label: 'Capy Loid', series: 'Spy x Family', palette: { paw: '#6B7C67' } },
  { id: 'guts', label: 'Capy Guts', series: 'Berserk', palette: { paw: '#1E293B' }, hideCheeks: true },
  { id: 'musashi', label: 'Capy Musashi', series: 'Vagabond' },
  { id: 'agni', label: 'Capy Agni', series: 'Fire Punch', hideCheeks: true },
  {
    id: 'dracula',
    label: 'Capy Drácula',
    series: 'Castlevania',
    palette: {
      head: '#C9B3A1',
      muzzle: '#B29986',
      ear: '#9A8270',
      paw: '#18181B',
    },
    hideCheeks: true,
  },
  { id: 'shinji', label: 'Capy Shinji', series: 'Evangelion', palette: { paw: '#E2E8F0' } },
  { id: 'asuka', label: 'Capy Asuka', series: 'Evangelion', palette: { paw: '#DC2626' } },
  { id: 'david', label: 'Capy David', series: 'Cyberpunk: Edgerunners' },
  { id: 'garen', label: 'Capy Garen', series: 'League of Legends', palette: { paw: '#CBD5E1' } },
  { id: 'yasuo', label: 'Capy Yasuo', series: 'League of Legends', palette: { paw: '#475569' } },

  // Heróis, Quadrinhos & Clássicos (12)
  { id: 'heman', label: 'Capy He-Man', series: 'Mestres do Universo' },
  { id: 'shera', label: 'Capy She-Ra', series: 'She-Ra', palette: { paw: '#F8FAFC' } },
  {
    id: 'spiderman',
    label: 'Capy Homem-Aranha',
    series: 'Marvel',
    palette: {
      body: '#1D4ED8',
      belly: '#DC2626',
      head: '#DC2626',
      muzzle: '#B91C1C',
      ear: '#B91C1C',
      earInner: '#EF4444',
      paw: '#DC2626',
    },
    hideCheeks: true,
    hideDefaultEyes: true,
    hideDefaultMouth: true,
    hideDefaultNostrils: true,
  },
  {
    id: 'batman',
    label: 'Capy Batman',
    series: 'DC Comics',
    palette: { paw: '#18181B' },
    hideCheeks: true,
    hideDefaultEars: true,
    hideDefaultEyes: true,
  },
  { id: 'superman', label: 'Capy Superman', series: 'DC Comics' },
  {
    id: 'ironman',
    label: 'Capy Homem de Ferro',
    series: 'Marvel',
    palette: {
      body: '#B91C1C',
      belly: '#F59E0B',
      head: '#DC2626',
      muzzle: '#F59E0B',
      paw: '#DC2626',
    },
    hideCheeks: true,
    hideDefaultEars: true,
    hideDefaultEyes: true,
    hideDefaultMouth: true,
    hideDefaultNostrils: true,
  },
  {
    id: 'hulk',
    label: 'Capy Hulk',
    series: 'Marvel',
    palette: {
      body: '#2E7D32',
      belly: '#43A047',
      head: '#388E3C',
      muzzle: '#2E7D32',
      ear: '#256628',
      earInner: '#66BB6A',
      paw: '#256628',
    },
    hideCheeks: true,
  },
  { id: 'strange', label: 'Capy Doutor Estranho', series: 'Marvel' },
  {
    id: 'doom',
    label: 'Capy Doutor Destino',
    series: 'Marvel',
    palette: {
      head: '#94A3B8',
      muzzle: '#64748B',
      paw: '#64748B',
    },
    hideCheeks: true,
    hideDefaultEars: true,
    hideDefaultEyes: true,
    hideDefaultMouth: true,
    hideDefaultNostrils: true,
  },
  {
    id: 'fate',
    label: 'Capy Senhor Destino',
    series: 'DC Comics',
    palette: {
      head: '#EAB308',
      muzzle: '#CA8A04',
      paw: '#FACC15',
    },
    hideCheeks: true,
    hideDefaultEars: true,
    hideDefaultEyes: true,
    hideDefaultMouth: true,
    hideDefaultNostrils: true,
  },
  {
    id: 'lobo',
    label: 'Capy Lobo',
    series: 'DC Comics',
    palette: {
      head: '#E2E8F0',
      muzzle: '#CBD5E1',
      ear: '#CBD5E1',
      earInner: '#94A3B8',
      paw: '#18181B',
    },
    hideCheeks: true,
  },
  { id: 'greenlantern', label: 'Capy Lanterna Verde', series: 'DC Comics', palette: { paw: '#16A34A' } },
];

export const CAPY_SKIN_IDS: CapyCostume[] = ALL_CAPY_SKINS.map((s) => s.id);

export const CAPY_SKINS_BY_ID: Record<CapyCostume, CapySkinMeta> = ALL_CAPY_SKINS.reduce(
  (acc, skin) => {
    acc[skin.id] = skin;
    return acc;
  },
  {} as Record<CapyCostume, CapySkinMeta>,
);

export const COSTUME_LABELS: Record<CapyCostume, string> = ALL_CAPY_SKINS.reduce(
  (acc, skin) => {
    acc[skin.id] = skin.label;
    return acc;
  },
  {} as Record<CapyCostume, string>,
);
