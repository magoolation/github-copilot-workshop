import { queryTasks } from './query.js';
import { nextDueDate } from './recurrence.js';
import { buildReport, formatReport } from './report.js';
import { renderTaskList } from './render.js';
import { TaskStore } from './store.js';
import { createTask } from './task.js';

/** Data de referência fixa: a saída desta demonstração precisa ser reproduzível. */
const HOJE = new Date('2026-06-15T12:00:00');

const store = new TaskStore([
  createTask({ title: 'Revisar PR de acessibilidade', priority: 'high', tags: ['code-review', 'a11y'] }),
  createTask({ title: 'Corrigir contraste do botão', priority: 'critical', dueDate: '2026-06-01', tags: ['a11y'] }),
  createTask({ title: 'Atualizar README', priority: 'low', tags: ['docs'] }),
  createTask({
    title: 'Enviar relatório semanal',
    priority: 'medium',
    dueDate: '2026-12-31',
    tags: ['gestao'],
    recurrence: 'weekly'
  })
]);

// Tarefa concluída com prazo vencido. Ela não deve contar como atrasada.
const changelog = store.add(createTask({ title: 'Publicar changelog', priority: 'medium', dueDate: '2026-05-20', tags: ['docs'] }));
store.update(changelog.id, { completed: true });

const abertas = queryTasks(store.all(), { status: 'open', sort: 'priority', pageSize: 3 }, HOJE);

console.log(`=== Tarefas abertas (página ${abertas.page} de ${abertas.pageCount}) ===`);
for (const task of abertas.items) {
  console.log(`- [${task.priority}] ${task.title}`);
}

console.log('\n=== Relatório geral ===');
console.log(formatReport(buildReport(store.all(), HOJE)));

// O painel também mostra o relatório do filtro atual, que pode não ter nenhuma tarefa.
const filtro = queryTasks(store.all(), { tags: ['arquitetura'] }, HOJE);
console.log('\n=== Relatório do filtro "arquitetura" ===');
console.log(formatReport(buildReport(filtro.items, HOJE)));

console.log('\n=== Recorrências ===');
for (const task of store.all()) {
  if (task.recurrence === 'none' || !task.dueDate) continue;
  console.log(`${task.title}: vence em ${task.dueDate}, próxima em ${nextDueDate(task.dueDate, task.recurrence)}`);
}

console.log('\n=== HTML da lista ===');
console.log(renderTaskList(abertas.items, HOJE));
