import { useFocusEffect } from '@react-navigation/native';
import { parseISO, subDays } from 'date-fns';
import { useCallback, useState } from 'react';

import { descansoRepository } from '../repositories/descansoRepository';
import { habitoRepository } from '../repositories/habitoRepository';
import { registroRepository } from '../repositories/registroRepository';
import { calcularConstancia, TAMANHO_DA_JANELA, type Constancia } from '../utils/constancia';
import { hoje, paraDataISO } from '../utils/datas';

export function useProgresso() {
  const [constancias, setConstancias] = useState<Constancia[]>([]);
  const [carregando, setCarregando] = useState(true);

  useFocusEffect(
    useCallback(() => {
      let cancelado = false;

      async function carregar() {
        const dia = hoje();
        const inicio = paraDataISO(subDays(parseISO(dia), TAMANHO_DA_JANELA - 1));

        const habitos = await habitoRepository.listarAtivos();
        const regras = await descansoRepository.listarTodas();
        const registros = await registroRepository.listarEntre(inicio, dia);

        if (cancelado) return;
        setConstancias(habitos.map((habito) => calcularConstancia(habito, regras, registros, dia)));
        setCarregando(false);
      }

      carregar().catch((erro) => console.error('Falha ao carregar o progresso:', erro));

      return () => {
        cancelado = true;
      };
    }, []),
  );

  return { constancias, carregando };
}
