import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useState } from 'react';

import { descansoRepository } from '../repositories/descansoRepository';
import { habitoRepository } from '../repositories/habitoRepository';
import { registroRepository } from '../repositories/registroRepository';
import type { Habito } from '../types/habitos';
import { hoje } from '../utils/datas';

export type HabitoDoDia = Habito & { feito: boolean };

export function useHabitosDeHoje() {
  const [ativos, setAtivos] = useState<HabitoDoDia[]>([]);
  const [emDescanso, setEmDescanso] = useState<Habito[]>([]);
  const [carregando, setCarregando] = useState(true);

  useFocusEffect(
    useCallback(() => {
      let cancelado = false;

      async function carregar() {
        const dia = hoje();
        const habitos = await habitoRepository.listarAtivos();
        const marcados = await registroRepository.listarMarcadosEm(dia);
        const descansos = await Promise.all(
          habitos.map((habito) => descansoRepository.estaEmDescanso(habito.id, dia)),
        );

        if (cancelado) return;
        setAtivos(
          habitos
            .filter((_, i) => !descansos[i])
            .map((habito) => ({ ...habito, feito: marcados.includes(habito.id) })),
        );
        setEmDescanso(habitos.filter((_, i) => descansos[i]));
        setCarregando(false);
      }

      carregar().catch((erro) => console.error('Falha ao carregar os hábitos:', erro));

      return () => {
        cancelado = true;
      };
    }, []),
  );

  async function alternar(habito: HabitoDoDia) {
    const dia = hoje();
    if (habito.feito) {
      await registroRepository.desmarcar(habito.id, dia);
    } else {
      await registroRepository.marcar(habito.id, dia);
    }
    setAtivos((atuais) => atuais.map((h) => (h.id === habito.id ? { ...h, feito: !h.feito } : h)));
  }

  return { ativos, emDescanso, carregando, alternar };
}
