import { getDay } from 'date-fns';
import * as Notifications from 'expo-notifications';

import { descansoRepository } from '../repositories/descansoRepository';
import { habitoRepository } from '../repositories/habitoRepository';
import type { DiaDaSemana } from '../types/habitos';
import { hoje } from '../utils/datas';
import { CANAL_LEMBRETE } from './canal';
import { planejarLembretes, type Horario } from './planejador';

/** Cancela todos os lembretes agendados. O app só agenda lembretes, então pode cancelar tudo. */
export async function cancelarLembretes(): Promise<void> {
  await Notifications.cancelAllScheduledNotificationsAsync();
}

/**
 * Refaz a agenda: cancela o que existia e agenda de novo os próximos dias.
 * Devolve quantos lembretes foram agendados.
 */
export async function agendarLembretes(horario: Horario): Promise<number> {
  await cancelarLembretes();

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
          // O ESLint não enxerga este export do expo-notifications (falso positivo,
          // o mesmo do canal.ts); o TypeScript o reconhece.
          // eslint-disable-next-line import/namespace
          type: Notifications.SchedulableTriggerInputTypes.DATE,
          date: lembrete.quando,
          channelId: CANAL_LEMBRETE,
        },
      }),
    ),
  );

  return lembretes.length;
}
