import { createTask } from './task.js';
import { isRecurrencePattern, isTaskPriority, type Task } from './types.js';

export interface CsvIssue {
  line: number;
  message: string;
}

export interface CsvImportResult {
  tasks: Task[];
  issues: CsvIssue[];
}

export const CSV_HEADER = ['title', 'priority', 'dueDate', 'tags', 'recurrence'] as const;

/**
 * Quebra uma linha de CSV respeitando campos entre aspas duplas.
 * Dentro de um campo com aspas, `""` representa uma aspas literal e `,` é conteúdo, não separador.
 */
export function parseCsvLine(line: string): string[] {
  const fields: string[] = [];
  let current = '';
  let insideQuotes = false;

  for (let index = 0; index < line.length; index += 1) {
    const char = line[index];
    if (insideQuotes) {
      if (char === '"') {
        if (line[index + 1] === '"') {
          current += '"';
          index += 1;
        } else {
          insideQuotes = false;
        }
      } else {
        current += char;
      }
      continue;
    }
    if (char === '"') {
      insideQuotes = true;
    } else if (char === ',') {
      fields.push(current);
      current = '';
    } else {
      current += char;
    }
  }

  fields.push(current);
  return fields.map(field => field.trim());
}

export function formatCsvField(value: string): string {
  return /[",\r\n]/.test(value) ? `"${value.replaceAll('"', '""')}"` : value;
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
    if (fields.length !== CSV_HEADER.length) {
      issues.push({ line: lineNumber, message: `Esperado ${CSV_HEADER.length} colunas, recebido ${fields.length}` });
      return;
    }

    const [title = '', priority = '', dueDate = '', tags = '', recurrence = ''] = fields;

    if (title.length === 0) {
      issues.push({ line: lineNumber, message: 'Título obrigatório' });
      return;
    }
    if (!isTaskPriority(priority)) {
      issues.push({ line: lineNumber, message: `Prioridade inválida: "${priority}"` });
      return;
    }
    const pattern = recurrence.length === 0 ? 'none' : recurrence;
    if (!isRecurrencePattern(pattern)) {
      issues.push({ line: lineNumber, message: `Recorrência inválida: "${recurrence}"` });
      return;
    }

    tasks.push(
      createTask({
        title,
        priority,
        dueDate: dueDate.length > 0 ? dueDate : undefined,
        tags: tags.length > 0 ? tags.split(',') : [],
        recurrence: pattern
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
