import { describe, expect, it } from 'vitest';
import { normalizeText, queryTasks } from '../src/query.js';
import { TODAY, makeTask } from './fixtures.js';

const tasks = [
  makeTask({ title: 'Revisar código', priority: 'high', tags: ['code-review'], dueDate: '2026-06-20' }),
  makeTask({ title: 'Corrigir contraste', priority: 'critical', tags: ['a11y', 'ui'], dueDate: '2026-06-01' }),
  makeTask({ title: 'Atualizar documentação', priority: 'low', tags: ['docs'], completed: true }),
  makeTask({ title: 'Auditoria de acessibilidade', priority: 'medium', tags: ['a11y'] })
];

describe('normalizeText', () => {
  it('remove acentos e caixa', () => {
    expect(normalizeText('  Documentação ')).toBe('documentacao');
  });
});

describe('queryTasks', () => {
  it('busca por texto ignorando acentos', () => {
    const result = queryTasks(tasks, { text: 'documentacao' }, TODAY);
    expect(result.items.map(task => task.title)).toEqual(['Atualizar documentação']);
  });

  it('busca também nas tags', () => {
    expect(queryTasks(tasks, { text: 'a11y' }, TODAY).total).toBe(2);
  });

  it('combina tags com E lógico', () => {
    expect(queryTasks(tasks, { tags: ['a11y', 'ui'] }, TODAY).total).toBe(1);
  });

  it('filtra por prioridades', () => {
    const result = queryTasks(tasks, { priorities: ['critical', 'high'] }, TODAY);
    expect(result.total).toBe(2);
  });

  it('filtra atrasadas usando a data de referência', () => {
    const result = queryTasks(tasks, { status: 'overdue' }, TODAY);
    expect(result.items.map(task => task.title)).toEqual(['Corrigir contraste']);
  });

  it('ordena por prazo colocando sem prazo no fim', () => {
    const result = queryTasks(tasks, { sort: 'dueDate' }, TODAY);
    expect(result.items.at(-1)?.dueDate).toBeUndefined();
  });

  it('pagina com página começando em 1', () => {
    const result = queryTasks(tasks, { pageSize: 2, page: 2, sort: 'priority' }, TODAY);
    expect(result.page).toBe(2);
    expect(result.pageCount).toBe(2);
    expect(result.items).toHaveLength(2);
    expect(result.items[0]?.priority).toBe('medium');
  });

  it('limita a página ao total disponível', () => {
    const result = queryTasks(tasks, { pageSize: 2, page: 99 }, TODAY);
    expect(result.page).toBe(2);
  });

  it('retorna pageCount 1 quando não há resultado', () => {
    const result = queryTasks(tasks, { text: 'inexistente' }, TODAY);
    expect(result).toMatchObject({ total: 0, page: 1, pageCount: 1 });
  });
});
