import { isOverdue } from './task.js';
import { PRIORITY_LABEL, type Task, type TaskPriority } from './types.js';

export function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

/** Botão de ícone com nome acessível: o ícone é decorativo e o nome vem do `aria-label`. */
export function renderTaskButton(taskTitle: string): string {
  const safeTitle = escapeHtml(taskTitle);
  return `<button type="button" class="icon-button" aria-label="Concluir ${safeTitle}"><span aria-hidden="true">✓</span></button>`;
}

/** Badge de prioridade com texto visível, para não depender apenas de cor. */
export function renderPriorityBadge(priority: TaskPriority): string {
  const label = PRIORITY_LABEL[priority];
  return `<span class="badge badge-${priority}">Prioridade ${escapeHtml(label)}</span>`;
}

/** Prazo com estado escrito em texto, para não depender apenas de cor. */
export function renderDueDate(task: Task, today = new Date()): string {
  if (!task.dueDate) {
    return '<span class="due due-none">Sem prazo</span>';
  }
  const late = isOverdue(task, today);
  const state = late ? 'Atrasada desde' : 'Vence em';
  return `<span class="due due-${late ? 'late' : 'ok'}">${state} ${escapeHtml(task.dueDate)}</span>`;
}

export function renderTaskItem(task: Task, today = new Date()): string {
  const checkboxId = `task-${escapeHtml(task.id)}`;
  const safeTitle = escapeHtml(task.title);
  return [
    '<li class="task">',
    `<input type="checkbox" id="${checkboxId}"${task.completed ? ' checked' : ''} />`,
    `<label for="${checkboxId}">${safeTitle}</label>`,
    renderPriorityBadge(task.priority),
    renderDueDate(task, today),
    renderTaskButton(task.title),
    '</li>'
  ].join('');
}

export function renderTaskList(tasks: Task[], today = new Date()): string {
  if (tasks.length === 0) {
    return '<p class="empty">Nenhuma tarefa encontrada.</p>';
  }
  const items = tasks.map(task => renderTaskItem(task, today)).join('');
  return `<ul class="task-list" aria-label="Lista de tarefas">${items}</ul>`;
}
