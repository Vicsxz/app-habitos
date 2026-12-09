import { addDays, differenceInCalendarDays, isAfter, set } from 'date-fns';

/** Quantos dias à frente ficam agendados. */
export const DIAS_DA_JANELA = 30;

export type Horario = { hora: number; minuto: number };

export type LembretePlanejado = {
  quando: Date;
  titulo: string;
  corpo: string;
};

// Dois textos que se alternam, sem citar nomes de hábitos.
const TEXTOS = [
  {
    titulo: 'Seus hábitos de hoje',
    corpo: 'Já deu uma olhada? Leva só um minuto para marcar.',
  },
  {
    titulo: 'Constância sem pressa',
    corpo: 'Se hoje foi um dia de descanso, tudo bem. Registre o que deu para fazer.',
  },
] as const;

// Dia de referência para alternar os textos. A escolha vem da data, e não da posição na lista:
// assim, reagendar não muda o texto de um mesmo dia.
const REFERENCIA = new Date(2026, 0, 1);

function indiceDoTexto(dia: Date): number {
  const diferenca = differenceInCalendarDays(dia, REFERENCIA);
  return ((diferenca % 2) + 2) % 2;
}

/**
 * Lista as notificações a agendar nos próximos dias.
 * - Hoje só entra se o horário ainda não passou.
 * - Dias em que `haHabitoNoDia` devolve false são pulados.
 */
export function planejarLembretes(
  agora: Date,
  horario: Horario,
  haHabitoNoDia: (dia: Date) => boolean,
  quantidadeDeDias: number = DIAS_DA_JANELA,
): LembretePlanejado[] {
  const lembretes: LembretePlanejado[] = [];

  for (let i = 0; i < quantidadeDeDias; i++) {
    const quando = set(addDays(agora, i), {
      hours: horario.hora,
      minutes: horario.minuto,
      seconds: 0,
      milliseconds: 0,
    });

    if (!isAfter(quando, agora)) continue;
    if (!haHabitoNoDia(quando)) continue;

    lembretes.push({ quando, ...TEXTOS[indiceDoTexto(quando)] });
  }

  return lembretes;
}
