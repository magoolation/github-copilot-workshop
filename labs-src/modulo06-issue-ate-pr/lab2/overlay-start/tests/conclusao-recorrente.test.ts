import { describe, expect, it } from 'vitest';
import { completeTask } from '../src/lifecycle.js';
import { TaskStore } from '../src/store.js';
import { TODAY, makeTask } from './fixtures.js';

/** Critérios de aceite da issue 002. Eles cobrem o caminho principal. */
describe('issue 002 — conclusão de tarefa recorrente', () => {
  it('cria a próxima ocorrência ao concluir uma tarefa semanal', () => {
    const original = makeTask({ title: 'Enviar relatório', dueDate: '2026-06-20', recurrence: 'weekly', tags: ['gestao'] });
    const store = new TaskStore([original]);

    const { concluida, proxima } = completeTask(store, original.id, TODAY);

    expect(concluida.completed).toBe(true);
    expect(proxima?.dueDate).toBe('2026-06-27');
    expect(proxima?.completed).toBe(false);
    expect(proxima?.title).toBe('Enviar relatório');
    expect(proxima?.recurrence).toBe('weekly');
    expect(proxima?.tags).toEqual(['gestao']);
  });

  it('guarda as duas tarefas na base', () => {
    const original = makeTask({ dueDate: '2026-06-20', recurrence: 'weekly' });
    const store = new TaskStore([original]);

    completeTask(store, original.id, TODAY);

    expect(store.size).toBe(2);
    expect(store.get(original.id)?.completed).toBe(true);
  });

  it('não cria nada ao concluir tarefa sem recorrência', () => {
    const original = makeTask({ dueDate: '2026-06-20', recurrence: 'none' });
    const store = new TaskStore([original]);

    const { proxima } = completeTask(store, original.id, TODAY);

    expect(proxima).toBeUndefined();
    expect(store.size).toBe(1);
  });
});
