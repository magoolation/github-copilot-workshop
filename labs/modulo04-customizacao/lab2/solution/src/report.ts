import { isOverdue } from './task.js';
import { PRIORITIES, type Task, type TaskPriority, type TaskReport } from './types.js';

function emptyByPriority(): Record<TaskPriority, number> {
  return { low: 0, medium: 0, high: 0, critical: 0 };
}

/** Monta o relatório consolidado. Com lista vazia, `completionRate` é 0 e não `NaN`. */
export function buildReport(tasks: Task[], today = new Date()): TaskReport {
  const byPriority = emptyByPriority();
  let completed = 0;
  let overdue = 0;

  for (const task of tasks) {
    byPriority[task.priority] += 1;
    if (task.completed) completed += 1;
    if (isOverdue(task, today)) overdue += 1;
  }

  const total = tasks.length;

  return {
    total,
    open: total - completed,
    completed,
    overdue,
    byPriority,
    completionRate: total === 0 ? 0 : Math.round((completed / total) * 100)
  };
}

export function formatReport(report: TaskReport): string {
  const distribution = [...PRIORITIES]
    .reverse()
    .map(priority => `${priority}=${report.byPriority[priority]}`)
    .join(' ');

  return [
    `Total: ${report.total}`,
    `Abertas: ${report.open}`,
    `Concluídas: ${report.completed} (${report.completionRate}%)`,
    `Atrasadas: ${report.overdue}`,
    `Prioridades: ${distribution}`
  ].join('\n');
}
