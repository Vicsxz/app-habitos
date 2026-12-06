import { format, parseISO } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { Constancia, DiaDaJanela, EstadoDoDia } from '../utils/constancia';
import { diaDaSemana } from '../utils/datas';
import { AnelDeProgresso, DURACAO_DA_ANIMACAO } from './AnelDeProgresso';

const INICIAIS = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];
const NOMES_DOS_DIAS = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];

const SIMBOLOS: Record<EstadoDoDia, string> = {
  feito: '●',
  pendente: '○',
  hoje: '◌',
  descanso: '·',
  anterior: ' ',
  arquivado: ' ',
};

const ROTULOS: Record<EstadoDoDia, string> = {
  feito: 'feito',
  pendente: 'em aberto',
  hoje: 'hoje, em aberto',
  descanso: 'descanso',
  anterior: 'antes da criação do hábito',
  arquivado: 'hábito arquivado nesse dia',
};

type Props = {
  constancia: Constancia;
  mensal?: Constancia;
  aoAlternarDia: (dia: DiaDaJanela) => void;
};

export function ResumoDeConstancia({ constancia, mensal, aoAlternarDia }: Props) {
  // "aberto" é o que o usuário pediu; "visivel" fica ligado um pouco mais, para o anel esvaziar.
  const [aberto, setAberto] = useState(false);
  const [visivel, setVisivel] = useState(false);
  const temporizador = useRef<ReturnType<typeof setTimeout> | null>(null);

  const { habito, dias, feitos, possiveis } = constancia;
  const resumo = possiveis === 0 ? 'Sem dias para contar ainda' : `${feitos} de ${possiveis} dias`;

  const progressoDoMes = mensal && mensal.possiveis > 0 ? mensal.feitos / mensal.possiveis : 0;
  const nomeDoMes = mensal
    ? format(parseISO(mensal.dias[mensal.dias.length - 1].data), "MMMM 'de' yyyy", {
        locale: ptBR,
      })
    : '';

  function alternarMes() {
    if (temporizador.current) clearTimeout(temporizador.current);

    if (aberto) {
      setAberto(false);
      temporizador.current = setTimeout(() => setVisivel(false), DURACAO_DA_ANIMACAO);
    } else {
      setVisivel(true);
      setAberto(true);
    }
  }

  return (
    <View style={styles.cartao}>
      <Pressable
        onPress={alternarMes}
        accessibilityRole="button"
        accessibilityState={{ expanded: aberto }}
        accessibilityHint="Mostra ou esconde o progresso do mês"
      >
        <Text style={styles.nome}>
          {habito.nome} {aberto ? '▴' : '▾'}
        </Text>
        <Text style={styles.resumo}>{resumo}</Text>
      </Pressable>

      {visivel && mensal && (
        <View style={styles.mensal}>
          {mensal.possiveis === 0 ? (
            <Text style={styles.semDias}>Sem dias para contar neste mês ainda.</Text>
          ) : (
            <AnelDeProgresso
              progresso={aberto ? progressoDoMes : 0}
              textoCentral={`${mensal.feitos}/${mensal.possiveis}`}
              legenda={nomeDoMes}
            />
          )}
        </View>
      )}

      <View style={styles.linha}>
        {dias.map((dia) => {
          const indice = diaDaSemana(dia.data);
          return (
            <Pressable
              key={dia.data}
              style={styles.dia}
              disabled={dia.estado === 'anterior' || dia.estado === 'arquivado'}
              onPress={() => aoAlternarDia(dia)}
              accessibilityRole="button"
              accessibilityLabel={`${habito.nome}, ${NOMES_DOS_DIAS[indice]}: ${ROTULOS[dia.estado]}`}
            >
              <Text style={styles.simbolo}>{SIMBOLOS[dia.estado]}</Text>
              <Text style={styles.inicial}>{INICIAIS[indice]}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  cartao: { paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#E4E7EB' },
  nome: { fontSize: 18, color: '#1F2933' },
  resumo: { fontSize: 14, color: '#52606D', marginTop: 2 },
  mensal: { alignItems: 'center', paddingVertical: 16 },
  semDias: { fontSize: 14, color: '#7B8794' },
  linha: { flexDirection: 'row', marginTop: 12, gap: 4 },
  dia: { width: 32, alignItems: 'center' },
  simbolo: { fontSize: 22, color: '#4F7CAC', height: 28 },
  inicial: { fontSize: 11, color: '#9AA5B1' },
});
