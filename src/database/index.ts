import { abrirBanco } from './conexao';
import { executarMigracoes } from './migracoes';

export { abrirBanco };

/** Abre o banco e aplica as migrações pendentes. Chamar uma vez, ao iniciar o app. */
export async function iniciarBanco(): Promise<void> {
  const db = await abrirBanco();
  await executarMigracoes(db);
}
