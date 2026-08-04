export type TaskPriority = 'low' | 'medium' | 'high' | 'critical';

export type RecurrencePattern = 'none' | 'daily' | 'weekly' | 'monthly';

export type TaskStatusFilter = 'all' | 'open' | 'completed' | 'overdue';

export type TaskSortField = 'priority' | 'dueDate' | 'title';

export interface Task {
  id: string;
  title: string;
  description?: string;
  priority: TaskPriority;
  /** Data no formato ISO `yyyy-mm-dd`. Ausente quando a tarefa não tem prazo. */
  dueDate?: string;
  completed: boolean;
  tags: string[];
  recurrence: RecurrencePattern;
}

export interface TaskQuery {
  text?: string;
  /** A tarefa precisa conter todas as tags informadas. */
  tags?: string[];
  priorities?: TaskPriority[];
  status?: TaskStatusFilter;
  sort?: TaskSortField;
  /** Página começando em 1. */
  page?: number;
  pageSize?: number;
}

export interface QueryResult {
  items: Task[];
  total: number;
  page: number;
  pageCount: number;
}

export interface TaskReport {
  total: number;
  open: number;
  completed: number;
  overdue: number;
  byPriority: Record<TaskPriority, number>;
  /** Percentual de tarefas concluídas, de 0 a 100, arredondado. */
  completionRate: number;
}

export const PRIORITY_WEIGHT: Record<TaskPriority, number> = {
  low: 1,
  medium: 2,
  high: 3,
  critical: 4
};

export const PRIORITIES: readonly TaskPriority[] = ['low', 'medium', 'high', 'critical'];

/** Rótulo em português de cada prioridade. Use sempre este mapa, não escreva o texto solto. */
export const PRIORITY_LABEL: Record<TaskPriority, string> = {
  low: 'baixa',
  medium: 'média',
  high: 'alta',
  critical: 'crítica'
};

export function isTaskPriority(value: string): value is TaskPriority {
  return (PRIORITIES as readonly string[]).includes(value);
}

export function isRecurrencePattern(value: string): value is RecurrencePattern {
  return ['none', 'daily', 'weekly', 'monthly'].includes(value);
}
