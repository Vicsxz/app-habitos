import { useEffect, useState } from 'react';
import { Animated, Easing, StyleSheet, Text, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

export const DURACAO_DA_ANIMACAO = 700;

const CirculoAnimado = Animated.createAnimatedComponent(Circle);

type Props = {
  /** De 0 a 1: quanto do anel fica preenchido. Mudar o valor anima a transição. */
  progresso: number;
  textoCentral: string;
  legenda?: string;
  tamanho?: number;
  espessura?: number;
};

export function AnelDeProgresso({
  progresso,
  textoCentral,
  legenda,
  tamanho = 120,
  espessura = 12,
}: Props) {
  const limitado = Math.min(1, Math.max(0, progresso));
  const raio = (tamanho - espessura) / 2;
  const circunferencia = 2 * Math.PI * raio;
  const centro = tamanho / 2;

  const [animado] = useState(() => new Animated.Value(0));

  useEffect(() => {
    Animated.timing(animado, {
      toValue: limitado,
      duration: DURACAO_DA_ANIMACAO,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
  }, [animado, limitado]);

  const deslocamento = animado.interpolate({
    inputRange: [0, 1],
    outputRange: [circunferencia, 0],
  });

  // Com o anel vazio, a ponta arredondada ainda desenharia uma bolinha: some até começar a encher.
  const opacidade = animado.interpolate({
    inputRange: [0, 0.01],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  return (
    <View
      style={styles.container}
      accessible
      accessibilityLabel={`${legenda ?? 'Progresso'}: ${textoCentral} dias`}
    >
      <View style={{ width: tamanho, height: tamanho }}>
        <Svg width={tamanho} height={tamanho}>
          <Circle
            cx={centro}
            cy={centro}
            r={raio}
            stroke="#E4E7EB"
            strokeWidth={espessura}
            fill="none"
          />
          <CirculoAnimado
            cx={centro}
            cy={centro}
            r={raio}
            stroke="#4F7CAC"
            strokeWidth={espessura}
            fill="none"
            strokeDasharray={circunferencia}
            strokeDashoffset={deslocamento}
            strokeLinecap="round"
            rotation={-90}
            origin={`${centro}, ${centro}`}
            opacity={opacidade}
          />
        </Svg>
        <View style={styles.centro}>
          <Text style={styles.texto}>{textoCentral}</Text>
        </View>
      </View>
      {legenda && <Text style={styles.legenda}>{legenda}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', gap: 8 },
  centro: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  texto: { fontSize: 22, fontWeight: '600', color: '#1F2933' },
  legenda: { fontSize: 13, color: '#7B8794' },
});
