import { createContext, useCallback, useMemo, useState, type ReactNode } from 'react';
import { useColorScheme } from 'react-native';

import { configuracoesRepository } from '../repositories/configuracoesRepository';
import { CORES, type Cores, type NomeDoTema, type PreferenciaDeTema } from './tema';

export type ValorDoTema = {
  /** Modo que está valendo agora (já resolvido, nunca "automático") */
  nome: NomeDoTema;
  cores: Cores;
  /** O que o usuário escolheu, inclusive "automático" */
  preferencia: PreferenciaDeTema;
  /** Troca a escolha e já guarda no celular */
  definirPreferencia: (preferencia: PreferenciaDeTema) => void;
};

export const TemaContext = createContext<ValorDoTema | null>(null);

type Props = {
  children: ReactNode;
  preferenciaInicial?: PreferenciaDeTema;
};

export function TemaProvider({ children, preferenciaInicial = 'automatico' }: Props) {
  const [preferencia, setPreferencia] = useState<PreferenciaDeTema>(preferenciaInicial);
  // Modo atual do celular: 'light', 'dark' ou nulo (se o sistema não informar).
  const esquemaDoSistema = useColorScheme();

  const definirPreferencia = useCallback((nova: PreferenciaDeTema) => {
    setPreferencia(nova);
    configuracoesRepository
      .salvarTema(nova)
      .catch((erro) => console.error('Falha ao salvar o tema:', erro));
  }, []);

  const valor = useMemo<ValorDoTema>(() => {
    const nome: NomeDoTema =
      preferencia === 'automatico'
        ? esquemaDoSistema === 'dark'
          ? 'escuro'
          : 'claro'
        : preferencia;

    return { nome, cores: CORES[nome], preferencia, definirPreferencia };
  }, [preferencia, esquemaDoSistema, definirPreferencia]);

  return <TemaContext.Provider value={valor}>{children}</TemaContext.Provider>;
}
