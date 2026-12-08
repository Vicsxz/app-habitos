import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStaticNavigation, type StaticParamList } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { BarraDeAbas } from '../components/BarraDeAbas';
import { ArquivadosScreen } from '../screens/ArquivadosScreen';
import { AjustesScreen } from '../screens/AjustesScreen';
import { FormularioHabitoScreen } from '../screens/FormularioHabitoScreen';
import { HojeScreen } from '../screens/HojeScreen';
import { ProgressoScreen } from '../screens/ProgressoScreen';

// Cabeçalho minimalista: título pequeno e centralizado, sem sombra.
// O fundo e a cor da seta vêm do tema de navegação (temaDeNavegacao.ts).
const OPCOES_DO_CABECALHO = {
  headerShadowVisible: false,
  headerTitleAlign: 'center',
  headerTitleStyle: { fontSize: 17, fontWeight: '500' },
} as const;

const Abas = createBottomTabNavigator({
  // Troca a barra padrão pela nossa, flutuante e só com ícones.
  tabBar: (props) => <BarraDeAbas {...props} />,
  screenOptions: OPCOES_DO_CABECALHO,
  screens: {
    Hoje: {
      screen: HojeScreen,
      options: { headerShown: false },
    },
    Progresso: ProgressoScreen,
    Ajustes: AjustesScreen,
  },
});

const PilhaRaiz = createNativeStackNavigator({
  screenOptions: { ...OPCOES_DO_CABECALHO, headerBackButtonDisplayMode: 'minimal' },
  screens: {
    Abas: {
      screen: Abas,
      options: { headerShown: false },
    },
    FormularioHabito: {
      screen: FormularioHabitoScreen,
      options: { title: 'Novo hábito', presentation: 'modal' },
    },
    Arquivados: {
      screen: ArquivadosScreen,
      options: { title: 'Arquivados' },
    },
  },
});

export const Navegacao = createStaticNavigation(PilhaRaiz);

// Ensina o TypeScript quais telas existem, para o navigate('...') ser checado.
type ParametrosDaPilha = StaticParamList<typeof PilhaRaiz>;

declare global {
  namespace ReactNavigation {
    // Padrão recomendado pela documentação do React Navigation: a interface
    // fica vazia de propósito, só estende os parâmetros das nossas telas.
    // eslint-disable-next-line @typescript-eslint/no-empty-object-type
    interface RootParamList extends ParametrosDaPilha {}
  }
}
