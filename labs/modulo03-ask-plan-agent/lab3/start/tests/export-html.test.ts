import { describe, expect, it } from 'vitest';
import { exportTasksAsHtmlPage } from '../src/export-html.js';
import { TODAY, makeTask } from './fixtures.js';

describe('exportTasksAsHtmlPage', () => {
  it('escapa o título da tarefa exatamente uma vez', () => {
    const page = exportTasksAsHtmlPage([makeTask({ title: 'Fluxo A & B' })], 'Relatório', TODAY);
    expect(page).toContain('Fluxo A &amp; B');
    expect(page).not.toContain('&amp;amp;');
  });

  it('mantém o badge de prioridade como HTML, não como texto', () => {
    const page = exportTasksAsHtmlPage([makeTask({ priority: 'critical' })], 'Relatório', TODAY);
    expect(page).toContain('<span class="badge badge-critical"');
    expect(page).not.toContain('&lt;span');
  });

  it('mantém o prazo como HTML e comunica o atraso em texto', () => {
    const page = exportTasksAsHtmlPage([makeTask({ dueDate: '2026-06-01' })], 'Relatório', TODAY);
    expect(page).toContain('Atrasada desde 2026-06-01');
    expect(page).not.toContain('&lt;span class="due');
  });

  it('escapa o título da página', () => {
    const page = exportTasksAsHtmlPage([], '<script>alert(1)</script>', TODAY);
    expect(page).not.toContain('<script>');
  });
});
