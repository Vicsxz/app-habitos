import { format, getDay, parseISO } from 'date-fns';

import type { DataISO, DiaDaSemana } from '../types/habitos';

/** Converte um Date para 'AAAA-MM-DD' usando o dia no calendário local. */
export function paraDataISO(data: Date): DataISO {
  return format(data, 'yyyy-MM-dd');
}

/** O dia de hoje, no calendário local do usuário. */
export function hoje(): DataISO {
  return paraDataISO(new Date());
}

/** Dia da semana de uma data 'AAAA-MM-DD': 0 = domingo ... 6 = sábado. */
export function diaDaSemana(data: DataISO): DiaDaSemana {
  return getDay(parseISO(data)) as DiaDaSemana;
}
