import { getDay } from 'date-fns';
import * as Notifications from 'expo-notifications';

import { descansoRepository } from '../repositories/descansoRepository';
import { habitoRepository } from '../repositories/habitoRepository';
import type { DiaDaSemana } from '../types/habitos';
import { hoje } from '../utils/datas';
import { CANAL_LEMBRETE } from './canal';
import { planejarLembretes, type Horario } from './planejador';

let filaDeTarefas: Promise<unknown> = Promise.resolve();

/**
 * Executa as tarefas de agendamento uma de cada vez, na ordem em que chegaram.
 * Evita que duas rodadas de "cancelar e agendar" se misturem.
 */
function naFila<T>(tarefa: () => Promise<T>): Promise<T> {
  const resultado = filaDeTarefas.then(tarefa);
  // A fila continua andando mesmo se esta tarefa falhar; quem chamou recebe o erro.
  filaDeTarefas = resultado.catch(() => undefined);
  return resultado;
}

/** Cancela todos os lembretes agendados. O app só agenda lembretes, então pode cancelar tudo. */
export function cancelarLembretes(): Promise<void> {
  return naFila(() => Notifications.cancelAllScheduledNotificationsAsync());
}

/**
 * Refaz a agenda: cancela o que existia e agenda de novo os próximos dias.
 * Devolve quantos lembretes foram agendados.
 */
export function agendarLembretes(horario: Horario): Promise<number> {
  return naFila(() => refazerAgenda(horario));
}

async function refazerAgenda(horario: Horario): Promise<number> {
  await Notifications.cancelAllScheduledNotificationsAsync();

  const habitos = await habitoRepository.listarAtivos();
  const regras = await Promise.all(
    habitos.map((habito) => descansoRepository.buscarVigente(habito.id, hoje())),
  );
  const diasDeDescanso = regras.map((regra) => regra?.dias ?? []);

  // Um dia tem lembrete se algum hábito ativo não descansa nesse dia da semana.
  const haHabitoNoDia = (dia: Date) =>
    diasDeDescanso.some((dias) => !dias.includes(getDay(dia) as DiaDaSemana));

  const lembretes = planejarLembretes(new Date(), horario, haHabitoNoDia);

  await Promise.all(
    lembretes.map((lembrete) =>
      Notifications.scheduleNotificationAsync({
        content: { title: lembrete.titulo, body: lembrete.corpo },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.DATE,
          date: lembrete.quando,
          channelId: CANAL_LEMBRETE,
        },
      }),
    ),
  );

  return lembretes.length;
}
