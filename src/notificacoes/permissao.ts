import * as Notifications from 'expo-notifications';

/** Garante que o app pode notificar, pedindo permissão só se for preciso. */
export async function garantirPermissao(): Promise<boolean> {
  const atual = await Notifications.getPermissionsAsync();
  if (atual.granted) return true;
  if (!atual.canAskAgain) return false;

  const pedido = await Notifications.requestPermissionsAsync();
  return pedido.granted;
}
