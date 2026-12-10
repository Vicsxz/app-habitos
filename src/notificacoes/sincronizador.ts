import * as Notifications from 'expo-notifications';

import { configuracoesRepository } from '../repositories/configuracoesRepository';
import { agendarLembretes } from './agendador';
import { configurarNotificacoes } from './canal';

/**
 * Renova a janela de lembretes se o lembrete estiver ligado.
 * Não pede permissão: se ela foi retirada, simplesmente não agenda.
 */
export async function sincronizarLembretes(): Promise<void> {
  const configuracao = await configuracoesRepository.obterLembrete();
  if (!configuracao.ativo) return;

  const permissao = await Notifications.getPermissionsAsync();
  if (!permissao.granted) return;

  await configurarNotificacoes();
  const total = await agendarLembretes(configuracao.horario);

  if (__DEV__) console.log('[lembretes] janela renovada:', total);
}
