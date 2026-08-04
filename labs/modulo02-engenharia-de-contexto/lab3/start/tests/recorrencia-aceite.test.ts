import { describe, expect, it } from 'vitest';
import { nextDueDate } from '../src/recurrence.js';

/**
 * Critérios de aceite da issue 010, transcritos como teste.
 * Eles cobrem o caminho principal. Não cobrem tudo o que precisa ser decidido.
 */
describe('issue 010 — próximo vencimento', () => {
  it('recorrência diária avança um dia', () => {
    expect(nextDueDate('2026-06-15', 'daily')).toBe('2026-06-16');
  });

  it('recorrência semanal avança sete dias', () => {
    expect(nextDueDate('2026-06-15', 'weekly')).toBe('2026-06-22');
  });

  it('recorrência mensal avança um mês', () => {
    expect(nextDueDate('2026-06-15', 'monthly')).toBe('2026-07-15');
  });

  it('tarefa sem recorrência não tem próximo vencimento', () => {
    expect(nextDueDate('2026-06-15', 'none')).toBeUndefined();
  });
});
