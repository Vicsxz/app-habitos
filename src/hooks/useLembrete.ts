import { useEffect, useState } from 'react';

import { agendarLembretes, cancelarLembretes } from '../notificacoes/agendador';
import { configurarNotificacoes } from '../notificacoes/canal';
import { garantirPermissao } from '../notificacoes/permissao';
import {
  configuracoesRepository,
  type ConfiguracaoDoLembrete,
  type HorarioDoLembrete,
} from '../repositories/configuracoesRepository';

const AVISO_SEM_PERMISSAO =
  'Sem permissão para notificações. Libere nas configurações do Android para receber o lembrete.';
const AVISO_DE_FALHA = 'Não foi possível atualizar o lembrete. Tente de novo.';

/** Configuração do lembrete diário e as ações para ligar, desligar e trocar o horário. */
export function useLembrete() {
  const [configuracao, setConfiguracao] = useState<ConfiguracaoDoLembrete | null>(null);
  const [ocupado, setOcupado] = useState(false);
  const [aviso, setAviso] = useState<string | null>(null);

  useEffect(() => {
    configuracoesRepository
      .obterLembrete()
      .then(setConfiguracao)
      .catch((erro) => console.error('Falha ao carregar o lembrete:', erro));
  }, []);

  /** Aplica uma nova configuração: pede permissão (se for ligar), agenda ou cancela e salva. */
  async function alterar(nova: ConfiguracaoDoLembrete) {
    if (!configuracao || ocupado) return;

    const anterior = configuracao;
    setAviso(null);
    setOcupado(true);

    try {
      if (nova.ativo && !anterior.ativo) {
        await configurarNotificacoes();
        if (!(await garantirPermissao())) {
          setAviso(AVISO_SEM_PERMISSAO);
          return;
        }
      }

      // Atualiza a tela na hora; agendar 30 lembretes leva alguns segundos.
      setConfiguracao(nova);

      if (nova.ativo) {
        await agendarLembretes(nova.horario);
      } else {
        await cancelarLembretes();
      }
      await configuracoesRepository.salvarLembrete(nova);
    } catch (erro) {
      console.error('Falha ao atualizar o lembrete:', erro);
      setConfiguracao(anterior);
      setAviso(AVISO_DE_FALHA);
    } finally {
      setOcupado(false);
    }
  }

  function alternar(ligar: boolean) {
    if (configuracao) return alterar({ ...configuracao, ativo: ligar });
  }

  function mudarHorario(horario: HorarioDoLembrete) {
    if (configuracao) return alterar({ ...configuracao, horario });
  }

  return { configuracao, ocupado, aviso, alternar, mudarHorario };
}
