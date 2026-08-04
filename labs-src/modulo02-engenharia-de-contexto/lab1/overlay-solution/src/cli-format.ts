import { isOverdue } from './task.js';
import { PRIORITY_LABEL, type Task } from './types.js';

/**
 * Formata uma tarefa como uma linha de terminal.
 * O formato é normativo e está definido em `docs/convencoes-cli.md`.
 */
export function formatTaskLine(task: Task, today = new Date()): string {
  const status = task.completed ? '[x]' : '[ ]';
  let linha = `${status} (${PRIORITY_LABEL[task.priority]}) ${task.title}`;

  if (task.dueDate) {
    const prazo = isOverdue(task, today) ? `atrasada desde ${task.dueDate}` : `vence em ${task.dueDate}`;
    linha += ` — ${prazo}`;
  }

  if (task.tags.length > 0) {
    const tags = [...task.tags].sort((a, b) => a.localeCompare(b, 'pt-BR')).map(tag => `#${tag}`);
    linha += ` ${tags.join(' ')}`;
  }

  return linha;
}
