import { isOverdue, sortByPriority, toIsoDate } from './task.js';
import type { QueryResult, Task, TaskQuery } from './types.js';

export const DEFAULT_PAGE_SIZE = 10;

/** Normaliza texto para busca: sem acentos, sem caixa e sem espaços nas pontas. */
export function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function matchesText(task: Task, text: string): boolean {
  const needle = normalizeText(text);
  if (needle.length === 0) return true;
  const haystack = [task.title, task.description ?? '', ...task.tags].map(normalizeText);
  return haystack.some(part => part.includes(needle));
}

function matchesStatus(task: Task, query: TaskQuery, today: Date): boolean {
  switch (query.status ?? 'all') {
    case 'open':
      return !task.completed;
    case 'completed':
      return task.completed;
    case 'overdue':
      return isOverdue(task, today);
    case 'all':
      return true;
  }
}

function compareDueDate(a: Task, b: Task): number {
  if (a.dueDate === b.dueDate) return 0;
  if (!a.dueDate) return 1;
  if (!b.dueDate) return -1;
  return a.dueDate < b.dueDate ? -1 : 1;
}

function applySort(tasks: Task[], query: TaskQuery): Task[] {
  switch (query.sort ?? 'priority') {
    case 'priority':
      return sortByPriority(tasks);
    case 'dueDate':
      return [...tasks].sort(compareDueDate);
    case 'title':
      return [...tasks].sort((a, b) => a.title.localeCompare(b.title, 'pt-BR'));
  }
}

/**
 * Filtra, ordena e pagina tarefas.
 * Todos os filtros informados são combinados com E lógico.
 */
export function queryTasks(tasks: Task[], query: TaskQuery = {}, today = new Date()): QueryResult {
  const referenceDay = new Date(`${toIsoDate(today)}T12:00:00`);

  const filtered = tasks.filter(task => {
    if (query.text !== undefined && !matchesText(task, query.text)) return false;
    if (query.tags?.length && !query.tags.every(tag => task.tags.includes(normalizeText(tag)))) return false;
    if (query.priorities?.length && !query.priorities.includes(task.priority)) return false;
    return matchesStatus(task, query, referenceDay);
  });

  const sorted = applySort(filtered, query);
  const total = sorted.length;
  const pageSize = Math.max(1, query.pageSize ?? DEFAULT_PAGE_SIZE);
  const pageCount = Math.max(1, Math.ceil(total / pageSize));
  const page = Math.min(Math.max(1, query.page ?? 1), pageCount);
  const start = (page - 1) * pageSize;

  return {
    items: sorted.slice(start, start + pageSize),
    total,
    page,
    pageCount
  };
}
