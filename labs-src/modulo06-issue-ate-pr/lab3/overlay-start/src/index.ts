import { buildReport, formatReport } from './report.js';
import { TaskStore } from './store.js';
import { createTask, filterByTag } from './task.js';

/** Data de referência fixa: a saída desta demonstração precisa ser reproduzível. */
const HOJE = new Date('2026-06-15T12:00:00');

const store = new TaskStore([
  createTask({ title: 'Revisar PR de acessibilidade', priority: 'high', tags: ['code-review', 'a11y'] }),
  createTask({ title: 'Corrigir contraste do botão', priority: 'critical', dueDate: '2026-06-01', tags: ['a11y'] }),
  createTask({ title: 'Atualizar README', priority: 'low', tags: ['docs'] }),
  createTask({ title: 'Publicar changelog', priority: 'medium', dueDate: '2026-05-20', tags: ['docs'] }),
  createTask({ title: 'Revisar acesso do fornecedor', priority: 'high', dueDate: '2026-06-30', tags: ['seguranca'] })
]);

console.log('=== Base inicial ===');
console.log(`Total de tarefas: ${store.size}`);
console.log(`Etiquetas oferecidas no filtro: ${store.tags().join(', ')}`);

const acesso = store.all().find(task => task.title.startsWith('Revisar acesso'));
store.remove(acesso?.id ?? '');

console.log('\n=== Relato A: exclusão ===');
console.log('Excluída: "Revisar acesso do fornecedor", única tarefa com a etiqueta "seguranca"');
console.log(`Total de tarefas depois da exclusão: ${store.size}`);
console.log(`Etiquetas oferecidas no filtro: ${store.tags().join(', ')}`);
console.log(`A etiqueta "seguranca" ainda aparece no filtro: ${store.tags().includes('seguranca') ? 'sim' : 'nao'}`);
console.log(`Tarefas retornadas ao filtrar por "seguranca": ${store.byTag('seguranca').length}`);

console.log('\n=== Relato B: filtro do painel ===');
console.log('Filtro digitado pela pessoa: "doc"');
console.log(`Tarefas retornadas pelo filtro "doc": ${filterByTag(store.all(), 'doc').length}`);
for (const task of filterByTag(store.all(), 'doc')) {
  console.log(`  - ${task.title} (etiquetas: ${task.tags.join(', ')})`);
}

console.log('\n=== Relatório do filtro "doc" ===');
console.log(formatReport(buildReport(filterByTag(store.all(), 'doc'), HOJE)));
