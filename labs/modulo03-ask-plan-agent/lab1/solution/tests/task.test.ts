import { describe, expect, it } from 'vitest';
import { filterByTag, isOverdue, normalizeTags, sortByPriority, summarizeTasks, toggleCompleted } from '../src/task.js';
import { TODAY, makeTask } from './fixtures.js';

describe('sortByPriority', () => {
  it('coloca a prioridade mais crítica primeiro', () => {
    const tasks = [
      makeTask({ priority: 'low' }),
      makeTask({ priority: 'critical' }),
      makeTask({ priority: 'medium' }),
      makeTask({ priority: 'high' })
    ];
    expect(sortByPriority(tasks).map(task => task.priority)).toEqual(['critical', 'high', 'medium', 'low']);
  });

  it('preserva a ordem de entrada quando a prioridade empata', () => {
    const primeira = makeTask({ title: 'Primeira', priority: 'high' });
    const segunda = makeTask({ title: 'Segunda', priority: 'high' });
    expect(sortByPriority([primeira, segunda]).map(task => task.title)).toEqual(['Primeira', 'Segunda']);
  });

  it('não altera o array recebido', () => {
    const tasks = [makeTask({ priority: 'low' }), makeTask({ priority: 'critical' })];
    const snapshot = [...tasks];
    sortByPriority(tasks);
    expect(tasks).toEqual(snapshot);
  });
});

describe('isOverdue', () => {
  it('considera atrasada a tarefa aberta com prazo no passado', () => {
    expect(isOverdue(makeTask({ dueDate: '2026-06-14' }), TODAY)).toBe(true);
  });

  it('não considera atrasada a tarefa que vence hoje', () => {
    expect(isOverdue(makeTask({ dueDate: '2026-06-15' }), TODAY)).toBe(false);
  });

  it('não considera atrasada a tarefa concluída', () => {
    expect(isOverdue(makeTask({ dueDate: '2020-01-01', completed: true }), TODAY)).toBe(false);
  });

  it('não considera atrasada a tarefa sem prazo', () => {
    expect(isOverdue(makeTask(), TODAY)).toBe(false);
  });
});

describe('tags', () => {
  it('filtra por tag ignorando caixa e espaços', () => {
    const tasks = [makeTask({ tags: ['security'] }), makeTask({ tags: ['docs'] })];
    expect(filterByTag(tasks, '  SECURITY ')).toHaveLength(1);
  });

  it('normaliza removendo duplicadas e vazias', () => {
    expect(normalizeTags([' A11y', 'a11y', '', '  '])).toEqual(['a11y']);
  });
});

describe('resumo', () => {
  it('conta abertas e concluídas', () => {
    const tasks = [makeTask(), makeTask({ completed: true }), makeTask()];
    expect(summarizeTasks(tasks)).toBe('2 abertas, 1 concluídas');
  });

  it('alterna a conclusão sem mutar a tarefa original', () => {
    const task = makeTask();
    expect(toggleCompleted(task).completed).toBe(true);
    expect(task.completed).toBe(false);
  });
});
