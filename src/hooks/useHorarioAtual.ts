import { useEffect, useState } from 'react';
import { AppState } from 'react-native';

/** Data e hora de agora, atualizada sozinha no início de cada minuto. */
export function useHorarioAtual(): Date {
  const [agora, setAgora] = useState(() => new Date());

  useEffect(() => {
    let temporizador: ReturnType<typeof setTimeout>;

    function atualizar() {
      const atual = new Date();
      setAgora(atual);
      // Quanto falta para o próximo minuto começar.
      const faltam = 60_000 - (atual.getSeconds() * 1000 + atual.getMilliseconds());
      temporizador = setTimeout(atualizar, faltam);
    }

    atualizar();

    // Ao voltar do segundo plano, o temporizador pode ter parado: recalcula na hora.
    const assinatura = AppState.addEventListener('change', (estado) => {
      if (estado === 'active') {
        clearTimeout(temporizador);
        atualizar();
      }
    });

    return () => {
      clearTimeout(temporizador);
      assinatura.remove();
    };
  }, []);

  return agora;
}
