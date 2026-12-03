import { StyleSheet, Text, View } from 'react-native';

import { diaDaSemana } from '../utils/datas';
import type { Constancia, EstadoDoDia } from '../utils/constancia';

const INICIAIS = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];

const SIMBOLOS: Record<EstadoDoDia, string> = {
  feito: '●',
  pendente: '○',
  hoje: '◌',
  descanso: '·',
  anterior: ' ',
};

type Props = {
  constancia: Constancia;
};

export function ResumoDeConstancia({ constancia }: Props) {
  const { habito, dias, feitos, possiveis } = constancia;
  const resumo = possiveis === 0 ? 'Sem dias para contar ainda' : `${feitos} de ${possiveis} dias`;

  return (
    <View style={styles.cartao} accessible accessibilityLabel={`${habito.nome}: ${resumo}`}>
      <Text style={styles.nome}>{habito.nome}</Text>
      <Text style={styles.resumo}>{resumo}</Text>

      <View style={styles.linha}>
        {dias.map((dia) => (
          <View key={dia.data} style={styles.dia}>
            <Text style={styles.simbolo}>{SIMBOLOS[dia.estado]}</Text>
            <Text style={styles.inicial}>{INICIAIS[diaDaSemana(dia.data)]}</Text>
          </View>
        ))}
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
