import { getDate, parseISO, subDays } from 'date-fns';

import type { DataISO, Habito, RegraDescanso, Registro } from '../types/habitos';
import { diaDaSemana, paraDataISO } from './datas';

export const TAMANHO_DA_JANELA = 7;

export type EstadoDoDia = 'feito' | 'pendente' | 'hoje' | 'descanso' | 'anterior';

export type DiaDaJanela = { data: DataISO; estado: EstadoDoDia };

export type Constancia = {
  habito: Habito;
  dias: DiaDaJanela[];
  feitos: number;
  possiveis: number;
};

/** A regra de descanso em vigor numa data: a de início mais recente que já começou. */
function regraVigente(regras: RegraDescanso[], data: DataISO): RegraDescanso | null {
  let vigente: RegraDescanso | null = null;
  for (const regra of regras) {
    const jaComecou = regra.vigenteDesde <= data;
    if (jaComecou && (vigente === null || regra.vigenteDesde > vigente.vigenteDesde)) {
      vigente = regra;
    }
  }
  return vigente;
}

/** Quantos dias do mês já passaram, contando hoje: de 1 a 31. */
export function diasDoMesAteHoje(hojeISO: DataISO): number {
  return getDate(parseISO(hojeISO));
}

/**
 * Calcula a constância de um hábito nos últimos dias, terminando em hojeISO.
 * Sem o último parâmetro, olha a janela de 7 dias; para o mês, passe diasDoMesAteHoje(hojeISO).
 */
export function calcularConstancia(
  habito: Habito,
  regras: RegraDescanso[],
  registros: Registro[],
  hojeISO: DataISO,
  quantidadeDeDias: number = TAMANHO_DA_JANELA,
): Constancia {
  const regrasDoHabito = regras.filter((regra) => regra.habitoId === habito.id);
  const marcados = new Set(
    registros
      .filter((registro) => registro.habitoId === habito.id)
      .map((registro) => registro.data),
  );

  const dias: DiaDaJanela[] = [];
  for (let atras = quantidadeDeDias - 1; atras >= 0; atras--) {
    const data = paraDataISO(subDays(parseISO(hojeISO), atras));

    let estado: EstadoDoDia;
    if (data < habito.criadoEm) {
      estado = 'anterior';
    } else if (marcados.has(data)) {
      estado = 'feito';
    } else if (regraVigente(regrasDoHabito, data)?.dias.includes(diaDaSemana(data))) {
      estado = 'descanso';
    } else if (data === hojeISO) {
      estado = 'hoje';
    } else {
      estado = 'pendente';
    }

    dias.push({ data, estado });
  }

  const feitos = dias.filter((dia) => dia.estado === 'feito').length;
  const pendentes = dias.filter((dia) => dia.estado === 'pendente').length;

  return { habito, dias, feitos, possiveis: feitos + pendentes };
}
