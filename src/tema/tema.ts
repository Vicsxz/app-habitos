// Tokens do tema: cores, raios e espaçamentos.
// As telas nunca escrevem cores direto: sempre pegam daqui (via useTema),
// assim o app inteiro troca entre claro e escuro de uma vez.
// Este arquivo não depende de nada do app, então pode ser copiado para
// os próximos projetos mobile.

export type NomeDoTema = 'claro' | 'escuro';

export type Cores = {
  /** Fundo das telas */
  fundo: string;
  /** Cards, campos e superfícies elevadas */
  card: string;
  /** Fundo da barra de navegação flutuante */
  barra: string;
  texto: string;
  textoSecundario: string;
  textoSuave: string;
  /** Contorno fino de cards, campos e barra (no lugar de sombra) */
  borda: string;
  /** Azul de destaque: aba ativa, botões e anel de progresso */
  destaque: string;
  /** Azul para texto e ícones (no escuro é mais claro, para dar contraste) */
  destaqueTexto: string;
  /** Fundo suave azulado: chips e item selecionado */
  destaqueSuave: string;
  /** Texto e ícone sobre um fundo `destaque` (botões) */
  textoSobreDestaque: string;
  iconeInativo: string;
  /** Parte "vazia" do anel de progresso */
  trilhaDoAnel: string;
  /** Ações destrutivas (excluir para sempre) */
  perigo: string;
  perigoSuave: string;
};

export const CORES_CLARO: Cores = {
  fundo: '#F4F6F9',
  card: '#FFFFFF',
  barra: '#FFFFFF',
  texto: '#1F2933',
  textoSecundario: '#52606D',
  textoSuave: '#7B8794',
  borda: '#E4E7EB',
  destaque: '#4F7CAC',
  destaqueTexto: '#4F7CAC',
  destaqueSuave: '#E3ECF5',
  textoSobreDestaque: '#FFFFFF',
  iconeInativo: '#9AA5B1',
  trilhaDoAnel: '#E4E7EB',
  perigo: '#C0392B',
  perigoSuave: '#FBEAE8',
};

export const CORES_ESCURO: Cores = {
  fundo: '#12171D',
  card: '#1C232B',
  barra: '#242D37',
  texto: '#E8ECF0',
  textoSecundario: '#B4BEC9',
  textoSuave: '#8795A3',
  borda: '#2E3945',
  destaque: '#4F7CAC',
  destaqueTexto: '#8DB1D9',
  destaqueSuave: '#1E2E40',
  textoSobreDestaque: '#FFFFFF',
  iconeInativo: '#8795A3',
  trilhaDoAnel: '#2E3945',
  perigo: '#E57373',
  perigoSuave: '#3A2326',
};

export const CORES: Record<NomeDoTema, Cores> = {
  claro: CORES_CLARO,
  escuro: CORES_ESCURO,
};

/** Arredondamento dos cantos */
export const RAIOS = {
  pequeno: 8,
  medio: 14,
  grande: 20,
  /** Cards e modais */
  card: 24,
  /** Barra flutuante e botões em formato de pílula */
  pilula: 999,
} as const;

/** Escala de espaçamento (margens e paddings) */
export const ESPACOS = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

/** O que o usuário escolhe em Ajustes. "automatico" segue o modo do celular. */
export type PreferenciaDeTema = 'automatico' | 'claro' | 'escuro';
