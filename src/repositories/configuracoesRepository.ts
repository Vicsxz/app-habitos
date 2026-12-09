import AsyncStorage from '@react-native-async-storage/async-storage';

import type { PreferenciaDeTema } from '../tema/tema';

const CHAVES = {
  nome: 'config:nome',
  tema: 'config:tema',
  lembreteAtivo: 'config:lembrete:ativo',
  lembreteHorario: 'config:lembrete:horario',
} as const;

const TEMAS_VALIDOS: readonly PreferenciaDeTema[] = ['automatico', 'claro', 'escuro'];

/** Horário do lembrete diário. Tem o mesmo formato que o planejador de lembretes usa. */
export type HorarioDoLembrete = { hora: number; minuto: number };

export type ConfiguracaoDoLembrete = {
  ativo: boolean;
  horario: HorarioDoLembrete;
};

/** Lembrete desligado por padrão, e às 20:00 quando o usuário o ligar. */
const HORARIO_PADRAO_DO_LEMBRETE: HorarioDoLembrete = { hora: 20, minuto: 0 };

/** Nome do usuário. Devolve texto vazio se nunca foi definido. */
async function obterNome(): Promise<string> {
  return (await AsyncStorage.getItem(CHAVES.nome)) ?? '';
}

/** Guarda o nome. Nome vazio apaga a configuração. */
async function salvarNome(nome: string): Promise<void> {
  const limpo = nome.trim();
  if (limpo === '') {
    await AsyncStorage.removeItem(CHAVES.nome);
  } else {
    await AsyncStorage.setItem(CHAVES.nome, limpo);
  }
}

/** Preferência de tema. Devolve "automatico" se nunca foi definida ou se o valor salvo for inválido. */
async function obterTema(): Promise<PreferenciaDeTema> {
  const salvo = await AsyncStorage.getItem(CHAVES.tema);
  return TEMAS_VALIDOS.find((tema) => tema === salvo) ?? 'automatico';
}

async function salvarTema(tema: PreferenciaDeTema): Promise<void> {
  await AsyncStorage.setItem(CHAVES.tema, tema);
}

/** Transforma "HH:mm" em horário. Devolve null se o texto não for um horário válido. */
function lerHorario(texto: string | null): HorarioDoLembrete | null {
  const partes = texto?.match(/^(\d{1,2}):(\d{2})$/);
  if (!partes) return null;

  const hora = Number(partes[1]);
  const minuto = Number(partes[2]);
  if (hora > 23 || minuto > 59) return null;

  return { hora, minuto };
}

/** Transforma o horário em "HH:mm", sempre com dois dígitos (ex.: 8:05 vira "08:05"). */
function escreverHorario({ hora, minuto }: HorarioDoLembrete): string {
  return `${String(hora).padStart(2, '0')}:${String(minuto).padStart(2, '0')}`;
}

/** Configuração do lembrete diário. Sem nada salvo (ou com valor inválido), vem desligado às 20:00. */
async function obterLembrete(): Promise<ConfiguracaoDoLembrete> {
  const [ativo, horario] = await Promise.all([
    AsyncStorage.getItem(CHAVES.lembreteAtivo),
    AsyncStorage.getItem(CHAVES.lembreteHorario),
  ]);

  return {
    ativo: ativo === 'true',
    horario: lerHorario(horario) ?? HORARIO_PADRAO_DO_LEMBRETE,
  };
}

async function salvarLembrete(configuracao: ConfiguracaoDoLembrete): Promise<void> {
  await Promise.all([
    AsyncStorage.setItem(CHAVES.lembreteAtivo, String(configuracao.ativo)),
    AsyncStorage.setItem(CHAVES.lembreteHorario, escreverHorario(configuracao.horario)),
  ]);
}

export const configuracoesRepository = {
  obterNome,
  salvarNome,
  obterTema,
  salvarTema,
  obterLembrete,
  salvarLembrete,
};
