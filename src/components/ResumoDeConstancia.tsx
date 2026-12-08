import { Ionicons } from '@expo/vector-icons';
import { format, parseISO } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { useMemo, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useTema } from '../hooks/useTema';
import { ESPACOS, RAIOS, type Cores } from '../tema/tema';
import type { Constancia, DiaDaJanela, EstadoDoDia } from '../utils/constancia';
import { diaDaSemana } from '../utils/datas';
import { AnelDeProgresso, DURACAO_DA_ANIMACAO } from './AnelDeProgresso';

const INICIAIS = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];
const NOMES_DOS_DIAS = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];

// Usado só pelo leitor de tela: na tela, cada estado é um ícone.
const ROTULOS: Record<EstadoDoDia, string> = {
  feito: 'feito',
  pendente: 'em aberto',
  hoje: 'hoje, em aberto',
  descanso: 'descanso',
  anterior: 'antes da criação do hábito',
  arquivado: 'hábito arquivado nesse dia',
};

function IconeDoDia({ estado, cores }: { estado: EstadoDoDia; cores: Cores }) {
  switch (estado) {
    case 'feito':
      return <Ionicons name="checkmark-circle" size={28} color={cores.destaqueTexto} />;
    case 'pendente':
      return <Ionicons name="ellipse-outline" size={28} color={cores.iconeInativo} />;
    case 'hoje':
      return <Ionicons name="ellipse-outline" size={28} color={cores.destaqueTexto} />;
    case 'descanso':
      return <Ionicons name="moon-outline" size={22} color={cores.textoSuave} />;
    default:
      // "anterior" e "arquivado": o dia não conta, fica um espaço vazio.
      return null;
  }
}

type Props = {
  constancia: Constancia;
  mensal?: Constancia;
  aoAlternarDia: (dia: DiaDaJanela) => void;
};

export function ResumoDeConstancia({ constancia, mensal, aoAlternarDia }: Props) {
  const { cores } = useTema();
  const estilos = useMemo(() => criarEstilos(cores), [cores]);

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
    <View style={estilos.card}>
      <Pressable
        style={estilos.cabecalho}
        onPress={alternarMes}
        accessibilityRole="button"
        accessibilityState={{ expanded: aberto }}
        accessibilityHint="Mostra ou esconde o progresso do mês"
      >
        <View style={estilos.titulos}>
          <Text style={estilos.nome} numberOfLines={2}>
            {habito.nome}
          </Text>
          <Text style={estilos.resumo}>{resumo}</Text>
        </View>
        <Ionicons
          name={aberto ? 'chevron-up' : 'chevron-down'}
          size={22}
          color={cores.textoSuave}
        />
      </Pressable>

      {visivel && mensal && (
        <View style={estilos.mensal}>
          {mensal.possiveis === 0 ? (
            <Text style={estilos.semDias}>Sem dias para contar neste mês ainda.</Text>
          ) : (
            <AnelDeProgresso
              progresso={aberto ? progressoDoMes : 0}
              textoCentral={`${mensal.feitos}/${mensal.possiveis}`}
              legenda={nomeDoMes}
            />
          )}
        </View>
      )}

      <View style={estilos.linha}>
        {dias.map((dia) => {
          const indice = diaDaSemana(dia.data);
          return (
            <Pressable
              key={dia.data}
              style={estilos.dia}
              disabled={dia.estado === 'anterior' || dia.estado === 'arquivado'}
              onPress={() => aoAlternarDia(dia)}
              accessibilityRole="button"
              accessibilityLabel={`${habito.nome}, ${NOMES_DOS_DIAS[indice]}: ${ROTULOS[dia.estado]}`}
            >
              <View style={estilos.icone}>
                <IconeDoDia estado={dia.estado} cores={cores} />
              </View>
              <Text style={[estilos.inicial, dia.estado === 'hoje' && estilos.inicialDeHoje]}>
                {INICIAIS[indice]}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

function criarEstilos(cores: Cores) {
  return StyleSheet.create({
    card: {
      padding: ESPACOS.xl,
      gap: ESPACOS.lg,
      backgroundColor: cores.card,
      borderRadius: RAIOS.card,
      borderWidth: 1,
      borderColor: cores.borda,
    },
    cabecalho: { flexDirection: 'row', alignItems: 'center', gap: ESPACOS.md },
    titulos: { flex: 1, gap: 2 },
    nome: { fontSize: 18, color: cores.texto },
    resumo: { fontSize: 14, color: cores.textoSecundario },
    mensal: { alignItems: 'center', paddingVertical: ESPACOS.sm },
    semDias: { fontSize: 14, color: cores.textoSuave },
    linha: { flexDirection: 'row', justifyContent: 'space-between' },
    dia: { minWidth: 36, alignItems: 'center', gap: ESPACOS.xs },
    icone: { height: 28, alignItems: 'center', justifyContent: 'center' },
    inicial: { fontSize: 12, color: cores.textoSuave },
    inicialDeHoje: { fontWeight: '600', color: cores.destaqueTexto },
  });
}
