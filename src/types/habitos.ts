/** Data no formato 'AAAA-MM-DD': o dia no calendário local do usuário. */
export type DataISO = string;

/** 0 = domingo, 1 = segunda ... 6 = sábado (mesmo padrão do Date.getDay()). */
export type DiaDaSemana = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export type Habito = {
  id: number;
  nome: string;
  criadoEm: DataISO;
  /** Vazio (null) enquanto o hábito está ativo. */
  arquivadoEm: DataISO | null;
};

export type RegraDescanso = {
  id: number;
  habitoId: number;
  vigenteDesde: DataISO;
  dias: DiaDaSemana[];
};

export type Registro = {
  id: number;
  habitoId: number;
  data: DataISO;
};

/** Dados que o formulário envia ao criar um hábito. */
export type NovoHabito = {
  nome: string;
  diasDescanso: DiaDaSemana[];
};
/** Intervalo em que um hábito ficou arquivado: de inicio até o dia anterior a fim. */
export type PeriodoArquivamento = {
  id: number;
  habitoId: number;
  inicio: DataISO;
  /** Vazio (null) enquanto o hábito continua arquivado. */
  fim: DataISO | null;
};
