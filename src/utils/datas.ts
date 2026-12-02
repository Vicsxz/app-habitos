import { format } from 'date-fns';

import type { DataISO } from '../types/habitos';

/** Converte um Date para 'AAAA-MM-DD' usando o dia no calendário local. */
export function paraDataISO(data: Date): DataISO {
  return format(data, 'yyyy-MM-dd');
}

/** O dia de hoje, no calendário local do usuário. */
export function hoje(): DataISO {
  return paraDataISO(new Date());
}
