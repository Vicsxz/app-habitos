import * as SQLite from 'expo-sqlite';

const NOME_DO_BANCO = 'habitos.db';

let promessaDoBanco: Promise<SQLite.SQLiteDatabase> | null = null;

/**
 * Devolve a conexão com o banco, abrindo-a só na primeira chamada.
 * Todo o app compartilha a mesma conexão.
 */
export function abrirBanco(): Promise<SQLite.SQLiteDatabase> {
  if (!promessaDoBanco) {
    promessaDoBanco = (async () => {
      const db = await SQLite.openDatabaseAsync(NOME_DO_BANCO);
      await db.execAsync('PRAGMA foreign_keys = ON;');
      return db;
    })();
  }
  return promessaDoBanco;
}
