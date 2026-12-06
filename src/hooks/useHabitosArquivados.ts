import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useState } from 'react';
import { hoje } from '../utils/datas';
import { habitoRepository } from '../repositories/habitoRepository';
import type { Habito } from '../types/habitos';

export function useHabitosArquivados() {
  const [arquivados, setArquivados] = useState<Habito[]>([]);
  const [carregando, setCarregando] = useState(true);

  useFocusEffect(
    useCallback(() => {
      let cancelado = false;

      async function carregar() {
        const lista = await habitoRepository.listarArquivados();
        if (cancelado) return;
        setArquivados(lista);
        setCarregando(false);
      }

      carregar().catch((erro) => console.error('Falha ao carregar os arquivados:', erro));

      return () => {
        cancelado = true;
      };
    }, []),
  );

  async function restaurar(id: number) {
    await habitoRepository.restaurar(id, hoje());
    setArquivados((atuais) => atuais.filter((habito) => habito.id !== id));
  }

  async function excluir(id: number) {
    await habitoRepository.excluir(id);
    setArquivados((atuais) => atuais.filter((habito) => habito.id !== id));
  }

  return { arquivados, carregando, restaurar, excluir };
}
