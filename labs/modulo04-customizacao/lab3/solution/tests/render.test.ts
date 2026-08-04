import { describe, expect, it } from 'vitest';
import { renderDueDate, renderPriorityBadge, renderTaskButton, renderTaskList } from '../src/render.js';
import { TODAY, makeTask } from './fixtures.js';

describe('renderTaskButton', () => {
  it('expõe nome acessível no botão de ícone', () => {
    const html = renderTaskButton('Concluir tarefa');
    expect(html).toContain('aria-label="Concluir Concluir tarefa"');
  });

  it('marca o ícone como decorativo', () => {
    expect(renderTaskButton('X')).toContain('aria-hidden="true"');
  });

  it('escapa o título', () => {
    expect(renderTaskButton('<script>')).not.toContain('<script>');
  });
});

describe('renderPriorityBadge', () => {
  it('mostra texto visível e não apenas cor', () => {
    expect(renderPriorityBadge('critical')).toContain('Prioridade crítica');
  });
});

describe('renderDueDate', () => {
  it('escreve o estado de atraso em texto', () => {
    expect(renderDueDate(makeTask({ dueDate: '2026-06-01' }), TODAY)).toContain('Atrasada desde');
  });

  it('escreve o prazo futuro em texto', () => {
    expect(renderDueDate(makeTask({ dueDate: '2026-07-01' }), TODAY)).toContain('Vence em');
  });

  it('informa ausência de prazo', () => {
    expect(renderDueDate(makeTask(), TODAY)).toContain('Sem prazo');
  });
});

describe('renderTaskList', () => {
  it('usa lista semântica', () => {
    const html = renderTaskList([makeTask()], TODAY);
    expect(html).toContain('<ul');
    expect(html).toContain('<li');
  });

  it('associa o checkbox a um label', () => {
    const task = makeTask();
    const html = renderTaskList([task], TODAY);
    expect(html).toContain(`id="task-${task.id}"`);
    expect(html).toContain(`for="task-${task.id}"`);
  });

  it('informa lista vazia em texto', () => {
    expect(renderTaskList([], TODAY)).toContain('Nenhuma tarefa encontrada');
  });
});
