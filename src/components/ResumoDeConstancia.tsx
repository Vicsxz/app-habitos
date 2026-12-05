import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { Constancia, DiaDaJanela, EstadoDoDia } from '../utils/constancia';
import { diaDaSemana } from '../utils/datas';

const INICIAIS = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];
const NOMES_DOS_DIAS = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];

const SIMBOLOS: Record<EstadoDoDia, string> = {
  feito: '●',
  pendente: '○',
  hoje: '◌',
  descanso: '·',
  anterior: ' ',
};

const ROTULOS: Record<EstadoDoDia, string> = {
  feito: 'feito',
  pendente: 'em aberto',
  hoje: 'hoje, em aberto',
  descanso: 'descanso',
  anterior: 'antes da criação do hábito',
};

type Props = {
  constancia: Constancia;
  aoAlternarDia: (dia: DiaDaJanela) => void;
};

export function ResumoDeConstancia({ constancia, aoAlternarDia }: Props) {
  const { habito, dias, feitos, possiveis } = constancia;
  const resumo = possiveis === 0 ? 'Sem dias para contar ainda' : `${feitos} de ${possiveis} dias`;

  return (
    <View style={styles.cartao}>
      <Text style={styles.nome}>{habito.nome}</Text>
      <Text style={styles.resumo}>{resumo}</Text>

      <View style={styles.linha}>
        {dias.map((dia) => {
          const indice = diaDaSemana(dia.data);
          return (
            <Pressable
              key={dia.data}
              style={styles.dia}
              disabled={dia.estado === 'anterior'}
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
  linha: { flexDirection: 'row', marginTop: 12, gap: 4 },
  dia: { width: 32, alignItems: 'center' },
  simbolo: { fontSize: 22, color: '#4F7CAC', height: 28 },
  inicial: { fontSize: 11, color: '#9AA5B1' },
});
