/** "Bom dia", "Boa tarde" ou "Boa noite", conforme a hora local. */
export function saudacao(agora: Date = new Date()): string {
  const hora = agora.getHours();
  if (hora >= 5 && hora < 12) return 'Bom dia';
  if (hora >= 12 && hora < 18) return 'Boa tarde';
  return 'Boa noite';
}
