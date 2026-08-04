import { renderDueDate, renderPriorityBadge } from './render.js';
import type { Task } from './types.js';

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function cell(value: string): string {
  return `<td>${escapeHtml(value)}</td>`;
}

/** Exporta a lista de tarefas como uma página HTML autocontida, para anexar em e-mail. */
export function exportTasksAsHtmlPage(tasks: Task[], titulo: string, today = new Date()): string {
  const rows = tasks.map(task =>
    [
      '<tr>',
      cell(escapeHtml(task.title)),
      cell(renderPriorityBadge(task.priority)),
      cell(renderDueDate(task, today)),
      '</tr>'
    ].join('')
  );

  return [
    '<!doctype html>',
    '<html lang="pt-BR">',
    '<head>',
    '<meta charset="utf-8" />',
    `<title>${escapeHtml(titulo)}</title>`,
    '</head>',
    '<body>',
    `<h1>${escapeHtml(titulo)}</h1>`,
    '<table>',
    '<caption>Tarefas</caption>',
    '<thead><tr><th scope="col">Tarefa</th><th scope="col">Prioridade</th><th scope="col">Prazo</th></tr></thead>',
    `<tbody>${rows.join('')}</tbody>`,
    '</table>',
    '</body>',
    '</html>'
  ].join('\n');
}
