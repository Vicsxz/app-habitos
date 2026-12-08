import { DarkTheme, DefaultTheme, type Theme } from '@react-navigation/native';

import type { Cores, NomeDoTema } from './tema';

/** Converte as cores do app para o formato de tema do React Navigation. */
export function criarTemaDeNavegacao(nome: NomeDoTema, cores: Cores): Theme {
  const base = nome === 'escuro' ? DarkTheme : DefaultTheme;

  return {
    ...base,
    colors: {
      // Cor da seta de voltar e dos botões do cabeçalho. A barra de abas é a nossa
      // (BarraDeAbas), então aqui "primary" só precisa ser neutra.
      primary: cores.texto,
      background: cores.fundo,
      // Fundo do cabeçalho: igual ao da tela, para o título parecer solto na página.
      card: cores.fundo,
      text: cores.texto,
      border: cores.borda,
      notification: cores.perigo,
    },
  };
}
