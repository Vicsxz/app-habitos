import { abrirBanco } from '../database';
import type { DataISO, DiaDaSemana, RegraDescanso } from '../types/habitos';
import { diaDaSemana } from '../utils/datas';
import { diasParaTexto, paraRegraDescanso, type LinhaRegraDescanso } from './mapeadores';

/**
 * Define os dias de descanso a partir de uma data.
 * Não altera as regras anteriores: o passado continua valendo como era.
 * Se já existir regra com a mesma data de início, ela é substituída.
 */
async function definir(
  habitoId: number,
  dias: DiaDaSemana[],
  vigenteDesde: DataISO,
): Promise<void> {
  const db = await abrirBanco();
  await db.runAsync(
    `INSERT INTO regras_descanso (habito_id, vigente_desde, dias)
     VALUES (?, ?, ?)
     ON CONFLICT (habito_id, vigente_desde) DO UPDATE SET dias = excluded.dias`,
    habitoId,
    vigenteDesde,
    diasParaTexto(dias),
  );
}

/** A regra em vigor numa data: a mais recente que começou até ela. */
async function buscarVigente(habitoId: number, data: DataISO): Promise<RegraDescanso | null> {
  const db = await abrirBanco();
  const linha = await db.getFirstAsync<LinhaRegraDescanso>(
    `SELECT * FROM regras_descanso
     WHERE habito_id = ? AND vigente_desde <= ?
     ORDER BY vigente_desde DESC
     LIMIT 1`,
    habitoId,
    data,
  );
  return linha ? paraRegraDescanso(linha) : null;
}

/** O dia da data é de descanso para este hábito? */
async function estaEmDescanso(habitoId: number, data: DataISO): Promise<boolean> {
  const regra = await buscarVigente(habitoId, data);
  if (!regra) return false;
  return regra.dias.includes(diaDaSemana(data));
}

/** Todas as regras de descanso de todos os hábitos, em ordem de início. */
async function listarTodas(): Promise<RegraDescanso[]> {
  const db = await abrirBanco();
  const linhas = await db.getAllAsync<LinhaRegraDescanso>(
    'SELECT * FROM regras_descanso ORDER BY habito_id, vigente_desde',
  );
  return linhas.map(paraRegraDescanso);
}

export const descansoRepository = {
  definir,
  buscarVigente,
  estaEmDescanso,
  listarTodas,
};
