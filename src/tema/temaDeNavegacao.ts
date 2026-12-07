import { DarkTheme, DefaultTheme, type Theme } from '@react-navigation/native';

import type { Cores, NomeDoTema } from './tema';

/** Converte as cores do app para o formato de tema do React Navigation. */
export function criarTemaDeNavegacao(nome: NomeDoTema, cores: Cores): Theme {
  const base = nome === 'escuro' ? DarkTheme : DefaultTheme;

  return {
    ...base,
    colors: {
      primary: cores.destaqueTexto,
      background: cores.fundo,
      card: cores.card,
      text: cores.texto,
      border: cores.borda,
      notification: cores.perigo,
    },
  };
}
