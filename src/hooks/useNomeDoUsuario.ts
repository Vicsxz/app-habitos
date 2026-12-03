import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useState } from 'react';

import { configuracoesRepository } from '../repositories/configuracoesRepository';

/** O nome salvo nos ajustes, relido toda vez que a tela volta a ficar visível. */
export function useNomeDoUsuario(): string {
  const [nome, setNome] = useState('');

  useFocusEffect(
    useCallback(() => {
      configuracoesRepository
        .obterNome()
        .then(setNome)
        .catch((erro) => console.error('Falha ao carregar o nome:', erro));
    }, []),
  );

  return nome;
}
