import { useFocusEffect } from '@react-navigation/native';
import { parseISO, subDays } from 'date-fns';
import { useCallback, useState } from 'react';

import { descansoRepository } from '../repositories/descansoRepository';
import { habitoRepository } from '../repositories/habitoRepository';
import { registroRepository } from '../repositories/registroRepository';
import {
  calcularConstancia,
  diasDoMesAteHoje,
  TAMANHO_DA_JANELA,
  type Constancia,
  type DiaDaJanela,
} from '../utils/constancia';
import { hoje, paraDataISO } from '../utils/datas';

export function useProgresso() {
  const [constancias, setConstancias] = useState<Constancia[]>([]);
  const [mensais, setMensais] = useState<Record<number, Constancia>>({});
  const [carregando, setCarregando] = useState(true);

  const carregar = useCallback(async () => {
    const dia = hoje();
    const diasNoMes = diasDoMesAteHoje(dia);
    const inicioDaJanela = paraDataISO(subDays(parseISO(dia), TAMANHO_DA_JANELA - 1));
    const inicioDoMes = paraDataISO(subDays(parseISO(dia), diasNoMes - 1));
    const inicio = inicioDoMes < inicioDaJanela ? inicioDoMes : inicioDaJanela;

    const habitos = await habitoRepository.listarAtivos();
    const regras = await descansoRepository.listarTodas();
    const periodos = await habitoRepository.listarPeriodos();
    const registros = await registroRepository.listarEntre(inicio, dia);

    const doMes: Record<number, Constancia> = {};
    for (const habito of habitos) {
      doMes[habito.id] = calcularConstancia(habito, regras, registros, periodos, dia, diasNoMes);
    }

    setConstancias(
      habitos.map((habito) => calcularConstancia(habito, regras, registros, periodos, dia)),
    );
    setMensais(doMes);
    setCarregando(false);
  }, []);

  useFocusEffect(
    useCallback(() => {
      carregar().catch((erro) => console.error('Falha ao carregar o progresso:', erro));
    }, [carregar]),
  );

  /** Marca o dia se estava sem marcação, ou desmarca se estava feito. */
  async function alternarDia(habitoId: number, dia: DiaDaJanela) {
    if (dia.estado === 'anterior' || dia.estado === 'arquivado') return;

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

  return { constancias, mensais, carregando, alternarDia };
}
