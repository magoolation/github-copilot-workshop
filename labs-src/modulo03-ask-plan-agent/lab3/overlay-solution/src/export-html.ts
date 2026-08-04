import { escapeHtml } from './html.js';
import { renderDueDate, renderPriorityBadge } from './render.js';
import type { Task } from './types.js';

/**
 * Célula que recebe **texto** e escapa.
 * Use com valor vindo do domínio, nunca com HTML já montado.
 */
function textCell(value: string): string {
  return `<td>${escapeHtml(value)}</td>`;
}

/**
 * Célula que recebe **HTML já montado** e não escapa.
 * Use apenas com a saída das funções de `render.ts`, que já escapam o que precisa.
 */
function htmlCell(markup: string): string {
  return `<td>${markup}</td>`;
}

/** Exporta a lista de tarefas como uma página HTML autocontida, para anexar em e-mail. */
export function exportTasksAsHtmlPage(tasks: Task[], titulo: string, today = new Date()): string {
  const rows = tasks.map(task =>
    [
      '<tr>',
      textCell(task.title),
      htmlCell(renderPriorityBadge(task.priority)),
      htmlCell(renderDueDate(task, today)),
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
