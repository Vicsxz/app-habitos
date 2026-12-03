import { abrirBanco } from '../database';
import type { DataISO, Registro } from '../types/habitos';
import { paraRegistro, type LinhaRegistro } from './mapeadores';

/** Marca o hábito como feito na data. Marcar duas vezes o mesmo dia não gera erro. */
async function marcar(habitoId: number, data: DataISO): Promise<void> {
  const db = await abrirBanco();
  await db.runAsync(
    `INSERT INTO registros (habito_id, data) VALUES (?, ?)
     ON CONFLICT (habito_id, data) DO NOTHING`,
    habitoId,
    data,
  );
}

/** Desfaz a marcação do dia. Se não havia marcação, nada acontece. */
async function desmarcar(habitoId: number, data: DataISO): Promise<void> {
  const db = await abrirBanco();
  await db.runAsync('DELETE FROM registros WHERE habito_id = ? AND data = ?', habitoId, data);
}

/** Ids dos hábitos marcados como feitos numa data. */
async function listarMarcadosEm(data: DataISO): Promise<number[]> {
  const db = await abrirBanco();
  const linhas = await db.getAllAsync<{ habito_id: number }>(
    'SELECT habito_id FROM registros WHERE data = ?',
    data,
  );
  return linhas.map((linha) => linha.habito_id);
}

/** Registros de todos os hábitos entre duas datas (inclusive). */
async function listarEntre(de: DataISO, ate: DataISO): Promise<Registro[]> {
  const db = await abrirBanco();
  const linhas = await db.getAllAsync<LinhaRegistro>(
    'SELECT * FROM registros WHERE data >= ? AND data <= ?',
    de,
    ate,
  );
  return linhas.map(paraRegistro);
}

export const registroRepository = {
  marcar,
  desmarcar,
  listarMarcadosEm,
  listarEntre,
};
