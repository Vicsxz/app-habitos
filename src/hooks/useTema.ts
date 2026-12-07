import { useContext } from 'react';

import { TemaContext, type ValorDoTema } from '../tema/TemaProvider';

export function useTema(): ValorDoTema {
  const valor = useContext(TemaContext);
  if (!valor) {
    throw new Error('useTema precisa estar dentro de um <TemaProvider>.');
  }
  return valor;
}
