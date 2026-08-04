import { readFileSync } from 'node:fs';
import { importTasksFromCsv } from './csv.js';
import { queryTasks } from './query.js';
import { buildReport, formatReport } from './report.js';
import { TaskStore } from './store.js';

/** Data de referência fixa: a saída desta demonstração precisa ser reproduzível. */
const HOJE = new Date('2026-06-15T12:00:00');

const csv = readFileSync(new URL('../data/tarefas.csv', import.meta.url), 'utf8');
const { tasks, issues } = importTasksFromCsv(csv);

console.log('=== Importação de data/tarefas.csv ===');
console.log(`Tarefas importadas: ${tasks.length}`);
console.log(`Problemas encontrados: ${issues.length}`);
for (const issue of issues) {
  console.log(`  linha ${issue.line}: ${issue.message}`);
}

console.log('\n=== Tarefas na base depois da importação ===');
const store = new TaskStore(tasks);
const ordenadas = queryTasks(store.all(), { sort: 'priority' }, HOJE);
for (const task of ordenadas.items) {
  console.log(`- [${task.priority}] ${task.title} | tags: ${task.tags.join(' + ') || '(nenhuma)'} | recorrência: ${task.recurrence}`);
}

console.log('\n=== Relatório das tarefas importadas ===');
console.log(formatReport(buildReport(store.all(), HOJE)));
