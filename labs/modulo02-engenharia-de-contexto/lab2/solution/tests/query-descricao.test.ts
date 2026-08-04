import { describe, expect, it } from 'vitest';
import { queryTasks } from '../src/query.js';
import { TODAY, makeTask } from './fixtures.js';

/**
 * Teste gerado depois de criar `.github/instructions/tests.instructions.md`.
 * Repare no que a instruction file produziu: nome em português descrevendo o
 * comportamento, `makeTask` com só os campos usados, `TODAY` em vez de `new Date()`
 * e uma asserção específica em vez de `toBeTruthy`.
 */
describe('queryTasks — busca na descrição', () => {
  it('encontra a tarefa pelo termo presente apenas na descrição', () => {
    const tasks = [
      makeTask({ title: 'Revisar PR', description: 'Conferir a paginação do relatório' }),
      makeTask({ title: 'Atualizar README' })
    ];

    const result = queryTasks(tasks, { text: 'paginacao' }, TODAY);

    expect(result.items.map(task => task.title)).toEqual(['Revisar PR']);
  });

  it('encontra o termo na descrição mesmo com acento cadastrado e busca sem acento', () => {
    const tasks = [makeTask({ title: 'Revisar PR', description: 'Ajustar a ordenação por prazo' })];

    expect(queryTasks(tasks, { text: 'ORDENACAO' }, TODAY).total).toBe(1);
  });

  it('não encontra tarefa cuja descrição não contém o termo', () => {
    const tasks = [makeTask({ title: 'Revisar PR', description: 'Conferir a paginação' })];

    expect(queryTasks(tasks, { text: 'contraste' }, TODAY).total).toBe(0);
  });
});
