import { describe, expect, it } from 'vitest';
import { completeTask } from '../src/lifecycle.js';
import { TaskStore } from '../src/store.js';
import { TODAY, makeTask } from './fixtures.js';

/**
 * Casos que a issue 002 não especificou. Cada teste congela uma decisão
 * registrada em `pr-description.md`.
 */
describe('issue 002 — casos que a issue não especificou', () => {
  it('avança a cadência até passar de hoje quando a série está atrasada', () => {
    // Vencia em 2026-05-04, cadência semanal, hoje é 2026-06-15.
    const original = makeTask({ dueDate: '2026-05-04', recurrence: 'weekly' });
    const store = new TaskStore([original]);

    const { proxima } = completeTask(store, original.id, TODAY);

    expect(proxima?.dueDate).toBe('2026-06-22');
  });

  it('preserva o dia do ciclo em vez de reancorar em hoje', () => {
    // 2026-05-04 é uma segunda-feira. 2026-06-22 também é.
    const original = makeTask({ dueDate: '2026-05-04', recurrence: 'weekly' });
    const store = new TaskStore([original]);

    const { proxima } = completeTask(store, original.id, TODAY);
    const diasDeDiferenca = (Date.parse(`${proxima?.dueDate}T00:00:00Z`) - Date.parse('2026-05-04T00:00:00Z')) / 86_400_000;

    expect(diasDeDiferenca % 7).toBe(0);
  });

  it('mantém o dia 31 quando a série mensal não passa por um mês curto', () => {
    const original = makeTask({ dueDate: '2026-03-31', recurrence: 'monthly' });
    const store = new TaskStore([original]);

    // 2026-03-31 -> 2026-04-30 (abril tem 30) -> 2026-05-30 -> 2026-06-30.
    const { proxima } = completeTask(store, original.id, TODAY);

    expect(proxima?.dueDate).toBe('2026-06-30');
  });

  it('a ancoragem no fim do mês é permanente, e isso é decisão consciente', () => {
    const original = makeTask({ dueDate: '2026-01-31', recurrence: 'monthly' });
    const store = new TaskStore([original]);

    // 2026-01-31 -> 2026-02-28 e, a partir daí, a série fica no dia 28.
    // Voltar ao dia 31 exigiria guardar a data âncora da série na tarefa.
    // Limitação registrada em pr-description.md.
    const { proxima } = completeTask(store, original.id, TODAY);

    expect(proxima?.dueDate).toBe('2026-06-28');
  });

  it('não cria próxima ocorrência para tarefa recorrente sem prazo', () => {
    const original = makeTask({ recurrence: 'weekly' });
    const store = new TaskStore([original]);

    const { proxima } = completeTask(store, original.id, TODAY);

    expect(proxima).toBeUndefined();
    expect(store.size).toBe(1);
  });

  it('dá um id novo à próxima ocorrência', () => {
    const original = makeTask({ dueDate: '2026-06-20', recurrence: 'weekly' });
    const store = new TaskStore([original]);

    const { concluida, proxima } = completeTask(store, original.id, TODAY);

    expect(proxima?.id).not.toBe(concluida.id);
  });

  it('não compartilha o array de etiquetas entre a original e a próxima', () => {
    const original = makeTask({ dueDate: '2026-06-20', recurrence: 'weekly', tags: ['gestao'] });
    const store = new TaskStore([original]);

    const { proxima } = completeTask(store, original.id, TODAY);
    const atualizada = store.update(proxima?.id ?? '', { tags: ['outra'] });

    expect(atualizada.tags).toEqual(['outra']);
    expect(store.get(original.id)?.tags).toEqual(['gestao']);
  });

  it('mantém a próxima ocorrência encontrável pela etiqueta', () => {
    const original = makeTask({ dueDate: '2026-06-20', recurrence: 'weekly', tags: ['gestao'] });
    const store = new TaskStore([original]);

    completeTask(store, original.id, TODAY);

    expect(store.byTag('gestao')).toHaveLength(2);
  });

  it('recusa id inexistente', () => {
    const store = new TaskStore([]);
    expect(() => completeTask(store, 'nao-existe', TODAY)).toThrow();
  });
});
