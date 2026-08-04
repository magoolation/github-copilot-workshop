import type { Task } from '../src/types.js';

let counter = 0;

/** Cria uma tarefa determinística para testes, sem depender de `crypto.randomUUID`. */
export function makeTask(overrides: Partial<Task> = {}): Task {
  counter += 1;
  return {
    id: `t${counter}`,
    title: `Tarefa ${counter}`,
    priority: 'medium',
    completed: false,
    tags: [],
    recurrence: 'none',
    ...overrides
  };
}

/** Data de referência fixa usada nos testes que dependem de "hoje". */
export const TODAY = new Date('2026-06-15T12:00:00');
