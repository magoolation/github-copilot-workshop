import { PRIORITY_WEIGHT, type Task } from './types.js';

export type NewTaskInput = Omit<Task, 'id' | 'completed' | 'tags' | 'recurrence'> & {
  tags?: string[];
  recurrence?: Task['recurrence'];
};

export function createTask(input: NewTaskInput): Task {
  return {
    ...input,
    id: crypto.randomUUID(),
    completed: false,
    tags: normalizeTags(input.tags ?? []),
    recurrence: input.recurrence ?? 'none'
  };
}

export function normalizeTags(tags: string[]): string[] {
  const seen = new Set<string>();
  for (const tag of tags) {
    const normalized = tag.trim().toLowerCase();
    if (normalized.length > 0) seen.add(normalized);
  }
  return [...seen];
}

/** Ordena da prioridade mais alta para a mais baixa. Empates preservam a ordem de entrada. */
export function sortByPriority(tasks: Task[]): Task[] {
  return tasks
    .map((task, index) => ({ task, index }))
    .sort((a, b) => {
      const byPriority = PRIORITY_WEIGHT[b.task.priority] - PRIORITY_WEIGHT[a.task.priority];
      return byPriority !== 0 ? byPriority : a.index - b.index;
    })
    .map(entry => entry.task);
}

export function isOverdue(task: Task, today = new Date()): boolean {
  if (!task.dueDate || task.completed) return false;
  return task.dueDate < toIsoDate(today);
}

export function filterByTag(tasks: Task[], tag: string): Task[] {
  const normalized = tag.trim().toLowerCase();
  return tasks.filter(task => task.tags.includes(normalized));
}

export function toggleCompleted(task: Task): Task {
  return { ...task, completed: !task.completed };
}

/** Flexiona no singular apenas quando a contagem é exatamente 1. Zero usa plural. */
function pluralizar(quantidade: number, singular: string, plural: string): string {
  return `${quantidade} ${quantidade === 1 ? singular : plural}`;
}

export function summarizeTasks(tasks: Task[]): string {
  const open = tasks.filter(task => !task.completed).length;
  const completed = tasks.length - open;
  return `${pluralizar(open, 'aberta', 'abertas')}, ${pluralizar(completed, 'concluída', 'concluídas')}`;
}

/** Converte uma data para `yyyy-mm-dd` usando o fuso local, sem depender de `toISOString`. */
export function toIsoDate(date: Date): string {
  const year = String(date.getFullYear()).padStart(4, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}
