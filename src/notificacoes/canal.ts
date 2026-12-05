import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

export const CANAL_LEMBRETE = 'lembrete-diario';

/** Define como as notificações se comportam e cria o canal do Android. */
export async function configurarNotificacoes(): Promise<void> {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldPlaySound: false,
      shouldSetBadge: false,
      shouldShowBanner: true,
      shouldShowList: true,
    }),
  });

  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync(CANAL_LEMBRETE, {
      name: 'Lembrete diário',
      // O ESLint não enxerga este export do expo-notifications (falso positivo);
      // o nome está na documentação do SDK e o TypeScript o reconhece.
      // eslint-disable-next-line import/namespace
      importance: Notifications.AndroidImportance.DEFAULT,
    });
  }
}
