import { abrirBanco } from '../database';
import type { DataISO, Habito, NovoHabito, PeriodoArquivamento } from '../types/habitos';
import {
  diasParaTexto,
  paraHabito,
  paraPeriodoArquivamento,
  type LinhaHabito,
  type LinhaPeriodoArquivamento,
} from './mapeadores';

/** Cria o hábito e a sua primeira regra de descanso, de uma vez só. */
async function criar(novo: NovoHabito, hoje: DataISO): Promise<Habito> {
  const nome = novo.nome.trim();
  if (nome === '') {
    throw new Error('O nome do hábito não pode ser vazio.');
  }

  const db = await abrirBanco();
  let idCriado = 0;

  await db.withTransactionAsync(async () => {
    const resultado = await db.runAsync(
      'INSERT INTO habitos (nome, criado_em) VALUES (?, ?)',
      nome,
      hoje,
    );
    idCriado = resultado.lastInsertRowId;

    await db.runAsync(
      'INSERT INTO regras_descanso (habito_id, vigente_desde, dias) VALUES (?, ?, ?)',
      idCriado,
      hoje,
      diasParaTexto(novo.diasDescanso),
    );
  });

  return { id: idCriado, nome, criadoEm: hoje, arquivadoEm: null };
}

/** Hábitos que não foram arquivados, do mais antigo para o mais novo. */
async function listarAtivos(): Promise<Habito[]> {
  const db = await abrirBanco();
  const linhas = await db.getAllAsync<LinhaHabito>(
    'SELECT * FROM habitos WHERE arquivado_em IS NULL ORDER BY criado_em, id',
  );
  return linhas.map(paraHabito);
}

/** Hábitos arquivados, do arquivado mais recentemente para o mais antigo. */
async function listarArquivados(): Promise<Habito[]> {
  const db = await abrirBanco();
  const linhas = await db.getAllAsync<LinhaHabito>(
    'SELECT * FROM habitos WHERE arquivado_em IS NOT NULL ORDER BY arquivado_em DESC, id DESC',
  );
  return linhas.map(paraHabito);
}

/** Todos os períodos em que algum hábito esteve arquivado. */
async function listarPeriodos(): Promise<PeriodoArquivamento[]> {
  const db = await abrirBanco();
  const linhas = await db.getAllAsync<LinhaPeriodoArquivamento>(
    'SELECT * FROM periodos_arquivamento ORDER BY habito_id, inicio',
  );
  return linhas.map(paraPeriodoArquivamento);
}

async function buscarPorId(id: number): Promise<Habito | null> {
  const db = await abrirBanco();
  const linha = await db.getFirstAsync<LinhaHabito>('SELECT * FROM habitos WHERE id = ?', id);
  return linha ? paraHabito(linha) : null;
}

async function renomear(id: number, novoNome: string): Promise<void> {
  const nome = novoNome.trim();
  if (nome === '') {
    throw new Error('O nome do hábito não pode ser vazio.');
  }
  const db = await abrirBanco();
  await db.runAsync('UPDATE habitos SET nome = ? WHERE id = ?', nome, id);
}

/**
 * Tira o hábito das listas sem apagar nada: histórico e regras continuam no banco.
 * Abre um período de arquivamento, para esses dias não contarem no progresso.
 */
async function arquivar(id: number, hoje: DataISO): Promise<void> {
  const db = await abrirBanco();
  await db.withTransactionAsync(async () => {
    const resultado = await db.runAsync(
      'UPDATE habitos SET arquivado_em = ? WHERE id = ? AND arquivado_em IS NULL',
      hoje,
      id,
    );
    if (resultado.changes > 0) {
      await db.runAsync(
        'INSERT INTO periodos_arquivamento (habito_id, inicio) VALUES (?, ?)',
        id,
        hoje,
      );
    }
  });
}

/**
 * Desfaz o arquivamento: o hábito volta às listas com todo o seu histórico.
 * Fecha o período de arquivamento: o dia da restauração já conta como ativo.
 */
async function restaurar(id: number, hoje: DataISO): Promise<void> {
  const db = await abrirBanco();
  await db.withTransactionAsync(async () => {
    const resultado = await db.runAsync(
      'UPDATE habitos SET arquivado_em = NULL WHERE id = ? AND arquivado_em IS NOT NULL',
      id,
    );
    if (resultado.changes > 0) {
      await db.runAsync(
        'UPDATE periodos_arquivamento SET fim = ? WHERE habito_id = ? AND fim IS NULL',
        hoje,
        id,
      );
    }
  });
}

/**
 * Exclui o hábito de forma definitiva, junto com as marcações, as regras de descanso
 * e os períodos de arquivamento.
 * Não tem volta: a interface só deve chamar isto depois de uma confirmação forte.
 */
async function excluir(id: number): Promise<void> {
  const db = await abrirBanco();
  await db.withTransactionAsync(async () => {
    await db.runAsync('DELETE FROM registros WHERE habito_id = ?', id);
    await db.runAsync('DELETE FROM regras_descanso WHERE habito_id = ?', id);
    await db.runAsync('DELETE FROM periodos_arquivamento WHERE habito_id = ?', id);
    await db.runAsync('DELETE FROM habitos WHERE id = ?', id);
  });
}

export const habitoRepository = {
  criar,
  listarAtivos,
  listarArquivados,
  listarPeriodos,
  buscarPorId,
  renomear,
  arquivar,
  restaurar,
  excluir,
};
