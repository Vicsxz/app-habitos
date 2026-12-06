import type {
  DiaDaSemana,
  Habito,
  PeriodoArquivamento,
  RegraDescanso,
  Registro,
} from '../types/habitos';

/** Linhas como o banco as devolve (snake_case). */
export type LinhaHabito = {
  id: number;
  nome: string;
  criado_em: string;
  arquivado_em: string | null;
};

export type LinhaRegraDescanso = {
  id: number;
  habito_id: number;
  vigente_desde: string;
  dias: string;
};

export type LinhaRegistro = {
  id: number;
  habito_id: number;
  data: string;
};

export function paraHabito(linha: LinhaHabito): Habito {
  return {
    id: linha.id,
    nome: linha.nome,
    criadoEm: linha.criado_em,
    arquivadoEm: linha.arquivado_em,
  };
}

export function paraRegraDescanso(linha: LinhaRegraDescanso): RegraDescanso {
  return {
    id: linha.id,
    habitoId: linha.habito_id,
    vigenteDesde: linha.vigente_desde,
    dias: textoParaDias(linha.dias),
  };
}

export function paraRegistro(linha: LinhaRegistro): Registro {
  return {
    id: linha.id,
    habitoId: linha.habito_id,
    data: linha.data,
  };
}

/** [6, 0, 6] vira '0,6': sem repetidos e em ordem. */
export function diasParaTexto(dias: DiaDaSemana[]): string {
  return [...new Set(dias)].sort((a, b) => a - b).join(',');
}

/** '0,6' vira [0, 6]. Texto vazio significa nenhum dia de descanso. */
export function textoParaDias(texto: string): DiaDaSemana[] {
  if (texto === '') return [];
  return texto.split(',').map((dia) => Number(dia) as DiaDaSemana);
}
export type LinhaPeriodoArquivamento = {
  id: number;
  habito_id: number;
  inicio: string;
  fim: string | null;
};

export function paraPeriodoArquivamento(linha: LinhaPeriodoArquivamento): PeriodoArquivamento {
  return {
    id: linha.id,
    habitoId: linha.habito_id,
    inicio: linha.inicio,
    fim: linha.fim,
  };
}
