import AsyncStorage from '@react-native-async-storage/async-storage';

const CHAVES = {
  nome: 'config:nome',
} as const;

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

export const configuracoesRepository = {
  obterNome,
  salvarNome,
};
