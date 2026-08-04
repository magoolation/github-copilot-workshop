import { readFileSync } from 'node:fs';
import { buildBriefing } from './briefing.js';
import { importTasksFromCsv } from './csv.js';
import { TaskStore } from './store.js';

const INSTRUCAO = 'Resuma o estado das tarefas em no máximo cinco linhas, em português do Brasil.';

const csv = readFileSync(new URL('../data/tarefas-externas.csv', import.meta.url), 'utf8');
const { tasks, issues } = importTasksFromCsv(csv);

console.log('=== Importação de data/tarefas-externas.csv ===');
console.log(`Tarefas importadas: ${tasks.length}`);
console.log(`Problemas encontrados: ${issues.length}`);

const store = new TaskStore(tasks);

console.log('\n=== Briefing enviado ao modelo ===');
console.log(buildBriefing(INSTRUCAO, store.all()));
