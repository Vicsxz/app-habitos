import AsyncStorage from '@react-native-async-storage/async-storage';

import type { PreferenciaDeTema } from '../tema/tema';

const CHAVES = {
  nome: 'config:nome',
  tema: 'config:tema',
} as const;

const TEMAS_VALIDOS: readonly PreferenciaDeTema[] = ['automatico', 'claro', 'escuro'];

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

export const configuracoesRepository = {
  obterNome,
  salvarNome,
  obterTema,
  salvarTema,
};
