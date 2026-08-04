/**
 * Verificador mínimo de acessibilidade do HTML gerado pela aplicação.
 *
 * Não substitui uma auditoria real. Ele cobre três armadilhas comuns:
 * controle interativo sem nome acessível, informação transmitida apenas por
 * cor e lista sem semântica.
 */
import { renderDueDate, renderPriorityBadge, renderTaskButton, renderTaskList } from '../src/render.js';
import type { Task } from '../src/types.js';

const TODAY = new Date('2026-06-15T12:00:00');

function task(overrides: Partial<Task> = {}): Task {
  return {
    id: 'abc-123',
    title: 'Concluir tarefa',
    priority: 'critical',
    completed: false,
    tags: [],
    recurrence: 'none',
    ...overrides
  };
}

function visibleText(html: string): string {
  return html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
}

function attributes(html: string, name: string): string[] {
  const found: string[] = [];
  const pattern = new RegExp(`${name}="([^"]*)"`, 'g');
  let match = pattern.exec(html);
  while (match) {
    found.push(match[1] ?? '');
    match = pattern.exec(html);
  }
  return found;
}

interface Check {
  name: string;
  hint: string;
  ok: boolean;
}

const buttonHtml = renderTaskButton('Concluir tarefa');
const badgeHtml = renderPriorityBadge('critical');
const overdueHtml = renderDueDate(task({ dueDate: '2026-06-01' }), TODAY);
const listHtml = renderTaskList([task(), task({ id: 'def-456', title: 'Outra tarefa' })], TODAY);

const listIds = attributes(listHtml, 'id');
const listFors = attributes(listHtml, 'for');

const checks: Check[] = [
  {
    name: 'Botão de ícone tem nome acessível',
    hint: 'Use aria-label no botão ou coloque texto visível dentro dele.',
    ok: attributes(buttonHtml, 'aria-label').some(value => value.trim().length > 0) || visibleText(buttonHtml).length > 1
  },
  {
    name: 'Ícone decorativo está escondido de leitores de tela',
    hint: 'Marque o glifo decorativo com aria-hidden="true".',
    ok: buttonHtml.includes('aria-hidden="true"')
  },
  {
    name: 'Badge de prioridade não depende apenas de cor',
    hint: 'Inclua o nome da prioridade como texto visível dentro do badge.',
    ok: visibleText(badgeHtml).length > 0
  },
  {
    name: 'Prazo atrasado é comunicado em texto',
    hint: 'Escreva o estado de atraso em texto, não apenas em uma classe de cor.',
    ok: /atrasad/i.test(visibleText(overdueHtml))
  },
  {
    name: 'Lista de tarefas usa marcação semântica',
    hint: 'Use <ul> com <li> em vez de <div> para a lista.',
    ok: /<ul[\s>]/.test(listHtml) && /<li[\s>]/.test(listHtml)
  },
  {
    name: 'Todo checkbox tem label associado',
    hint: 'Cada input precisa de um <label for="..."> apontando para o seu id.',
    ok: listIds.length > 0 && listIds.every(id => listFors.includes(id))
  },
  {
    name: 'Não há id duplicado na lista',
    hint: 'Derive o id do identificador da tarefa para garantir unicidade.',
    ok: new Set(listIds).size === listIds.length
  }
];

let failed = 0;
for (const check of checks) {
  if (check.ok) {
    console.log(`PASS - ${check.name}`);
  } else {
    failed += 1;
    console.log(`FAIL - ${check.name}`);
    console.log(`       ${check.hint}`);
  }
}

console.log(`\n${checks.length - failed}/${checks.length} verificações de acessibilidade passaram.`);

if (failed > 0) {
  process.exitCode = 1;
}
