import type { SQLiteDatabase } from 'expo-sqlite';

/**
 * Lista ordenada de migrações. A posição na lista é o número da versão.
 * Regra de ouro: nunca edite uma migração que já rodou no seu celular.
 * Para mudar o banco, acrescente uma nova no final da lista.
 */
const MIGRACOES: string[] = [
  // Versão 1: tabelas iniciais
  `
  CREATE TABLE habitos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    criado_em TEXT NOT NULL,
    arquivado_em TEXT
  );

  CREATE TABLE regras_descanso (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    habito_id INTEGER NOT NULL REFERENCES habitos(id),
    vigente_desde TEXT NOT NULL,
    dias TEXT NOT NULL
  );
  CREATE INDEX idx_regras_habito_vigencia
    ON regras_descanso (habito_id, vigente_desde);

  CREATE TABLE registros (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    habito_id INTEGER NOT NULL REFERENCES habitos(id),
    data TEXT NOT NULL,
    UNIQUE (habito_id, data)
  );
  `,
  // Versão 2: uma regra de descanso por hábito em cada data de início
  `
  DROP INDEX idx_regras_habito_vigencia;
  CREATE UNIQUE INDEX idx_regras_unica_vigencia
    ON regras_descanso (habito_id, vigente_desde);
  `,
  // Versão 3: períodos em que um hábito ficou arquivado.
  // inicio = dia em que foi arquivado; fim = dia em que foi restaurado (vazio enquanto arquivado).
  // Os dias de inicio até o dia anterior a fim não contam no progresso.
  `
  CREATE TABLE periodos_arquivamento (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    habito_id INTEGER NOT NULL REFERENCES habitos(id),
    inicio TEXT NOT NULL,
    fim TEXT
  );
  CREATE INDEX idx_periodos_habito ON periodos_arquivamento (habito_id);

  INSERT INTO periodos_arquivamento (habito_id, inicio)
  SELECT id, arquivado_em FROM habitos WHERE arquivado_em IS NOT NULL;
  `,
];

/** Aplica, em ordem, as migrações que o banco ainda não tem. */
export async function executarMigracoes(db: SQLiteDatabase): Promise<void> {
  const resultado = await db.getFirstAsync<{ user_version: number }>('PRAGMA user_version');
  const versaoAtual = resultado?.user_version ?? 0;

  for (let i = versaoAtual; i < MIGRACOES.length; i++) {
    await db.withTransactionAsync(async () => {
      await db.execAsync(MIGRACOES[i]);
      await db.execAsync(`PRAGMA user_version = ${i + 1}`);
    });
  }
}
