import { useFocusEffect } from '@react-navigation/native';
import { parseISO, subDays } from 'date-fns';
import { useCallback, useState } from 'react';

import { descansoRepository } from '../repositories/descansoRepository';
import { habitoRepository } from '../repositories/habitoRepository';
import { registroRepository } from '../repositories/registroRepository';
import {
  calcularConstancia,
  TAMANHO_DA_JANELA,
  type Constancia,
  type DiaDaJanela,
} from '../utils/constancia';
import { hoje, paraDataISO } from '../utils/datas';

export function useProgresso() {
  const [constancias, setConstancias] = useState<Constancia[]>([]);
  const [carregando, setCarregando] = useState(true);

  const carregar = useCallback(async () => {
    const dia = hoje();
    const inicio = paraDataISO(subDays(parseISO(dia), TAMANHO_DA_JANELA - 1));

    const habitos = await habitoRepository.listarAtivos();
    const regras = await descansoRepository.listarTodas();
    const registros = await registroRepository.listarEntre(inicio, dia);

    setConstancias(habitos.map((habito) => calcularConstancia(habito, regras, registros, dia)));
    setCarregando(false);
  }, []);

  useFocusEffect(
    useCallback(() => {
      carregar().catch((erro) => console.error('Falha ao carregar o progresso:', erro));
    }, [carregar]),
  );

  /** Marca o dia se estava sem marcação, ou desmarca se estava feito. */
  async function alternarDia(habitoId: number, dia: DiaDaJanela) {
    if (dia.estado === 'anterior') return;

    try {
      if (dia.estado === 'feito') {
        await registroRepository.desmarcar(habitoId, dia.data);
      } else {
        await registroRepository.marcar(habitoId, dia.data);
      }
      await carregar();
    } catch (erro) {
      console.error('Falha ao alternar o dia:', erro);
    }
  }

  return { constancias, carregando, alternarDia };
}
