/**
 * Dono único da regra de escape de HTML.
 *
 * Toda geração de HTML do projeto passa por aqui. Se a regra mudar — por exemplo,
 * para tratar uma entidade nova — existe um lugar para mudar e um lugar para testar.
 */
export function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}
