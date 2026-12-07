import { createContext, useMemo, useState, type ReactNode } from 'react';
import { useColorScheme } from 'react-native';

import { CORES, type Cores, type NomeDoTema } from './tema';

export type PreferenciaDeTema = 'automatico' | 'claro' | 'escuro';

export type ValorDoTema = {
  /** Modo que está valendo agora (já resolvido, nunca "automático") */
  nome: NomeDoTema;
  cores: Cores;
  /** O que o usuário escolheu, inclusive "automático" */
  preferencia: PreferenciaDeTema;
  definirPreferencia: (preferencia: PreferenciaDeTema) => void;
};

export const TemaContext = createContext<ValorDoTema | null>(null);

type Props = {
  children: ReactNode;
  preferenciaInicial?: PreferenciaDeTema;
};

export function TemaProvider({ children, preferenciaInicial = 'automatico' }: Props) {
  const [preferencia, definirPreferencia] = useState<PreferenciaDeTema>(preferenciaInicial);
  // Modo atual do celular: 'light', 'dark' ou nulo (se o sistema não informar).
  const esquemaDoSistema = useColorScheme();

  const valor = useMemo<ValorDoTema>(() => {
    const nome: NomeDoTema =
      preferencia === 'automatico'
        ? esquemaDoSistema === 'dark'
          ? 'escuro'
          : 'claro'
        : preferencia;

    return { nome, cores: CORES[nome], preferencia, definirPreferencia };
  }, [preferencia, esquemaDoSistema]);

  return <TemaContext.Provider value={valor}>{children}</TemaContext.Provider>;
}
