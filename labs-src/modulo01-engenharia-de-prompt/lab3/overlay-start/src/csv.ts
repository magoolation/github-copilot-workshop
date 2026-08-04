import { createTask } from './task.js';
import type { RecurrencePattern, Task, TaskPriority } from './types.js';

export interface CsvIssue {
  line: number;
  message: string;
}

export interface CsvImportResult {
  tasks: Task[];
  issues: CsvIssue[];
}

export const CSV_HEADER = ['title', 'priority', 'dueDate', 'tags', 'recurrence'] as const;

export function parseCsvLine(line: string): string[] {
  return line.split(',').map(field => field.trim());
}

export function formatCsvField(value: string): string {
  return value;
}

/**
 * Importa tarefas de um CSV com cabeçalho `title,priority,dueDate,tags,recurrence`.
 * Linhas inválidas são reportadas em `issues` e não entram em `tasks`.
 */
export function importTasksFromCsv(content: string): CsvImportResult {
  const tasks: Task[] = [];
  const issues: CsvIssue[] = [];
  const lines = content.split(/\r?\n/).filter(line => line.trim().length > 0);

  if (lines.length === 0) {
    return { tasks, issues };
  }

  const [headerLine, ...rows] = lines;
  const header = parseCsvLine(headerLine ?? '').map(column => column.toLowerCase());
  const expected = CSV_HEADER.map(column => column.toLowerCase());
  if (header.join(',') !== expected.join(',')) {
    issues.push({ line: 1, message: `Cabeçalho esperado: ${CSV_HEADER.join(',')}` });
    return { tasks, issues };
  }

  rows.forEach((row, rowIndex) => {
    const lineNumber = rowIndex + 2;
    const fields = parseCsvLine(row);
    const [title = '', priority = '', dueDate = '', tags = '', recurrence = ''] = fields;

    if (title.length === 0) {
      issues.push({ line: lineNumber, message: 'Título obrigatório' });
      return;
    }

    tasks.push(
      createTask({
        title,
        priority: priority as TaskPriority,
        dueDate: dueDate.length > 0 ? dueDate : undefined,
        tags: tags.length > 0 ? tags.split(',') : [],
        recurrence: (recurrence.length > 0 ? recurrence : 'none') as RecurrencePattern
      })
    );
  });

  return { tasks, issues };
}

export function exportTasksToCsv(tasks: Task[]): string {
  const rows = tasks.map(task =>
    [task.title, task.priority, task.dueDate ?? '', task.tags.join(','), task.recurrence]
      .map(formatCsvField)
      .join(',')
  );
  return [CSV_HEADER.join(','), ...rows].join('\n');
}
