import { describe, expect, it } from 'vitest';
import { summarizeTasks } from '../src/task.js';
import { makeTask } from './fixtures.js';

/** Critérios de aceite da issue 001, transcritos como teste. */
describe('issue 001 — plural no resumo', () => {
  it('usa singular nos dois grupos quando há uma tarefa em cada', () => {
    expect(summarizeTasks([makeTask(), makeTask({ completed: true })])).toBe('1 aberta, 1 concluída');
  });

  it('flexiona os grupos de forma independente', () => {
    const tasks = [makeTask(), makeTask({ completed: true }), makeTask({ completed: true })];
    expect(summarizeTasks(tasks)).toBe('1 aberta, 2 concluídas');
  });

  it('usa plural com zero tarefas', () => {
    expect(summarizeTasks([])).toBe('0 abertas, 0 concluídas');
  });
});
