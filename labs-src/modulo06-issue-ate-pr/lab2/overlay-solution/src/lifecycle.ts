import { nextDueDate } from './recurrence.js';
import type { TaskStore } from './store.js';
import { createTask, toIsoDate } from './task.js';
import type { Task } from './types.js';

export interface CompletionResult {
  concluida: Task;
  proxima?: Task;
}

/**
 * Limite de segurança para o avanço de uma série muito atrasada.
 * Uma tarefa diária esquecida por três anos não deve gerar um laço longo.
 */
const MAX_AVANCOS = 1000;

/**
 * Calcula o vencimento da próxima ocorrência.
 *
 * Decisão registrada em `pr-description.md`: a cadência é ancorada na data
 * original, e não em "hoje". Quando a tarefa está atrasada, avançamos pela
 * cadência até passar de hoje, preservando o dia do ciclo.
 */
function proximoVencimento(dueDate: string, task: Task, today: Date): string | undefined {
  let candidato = nextDueDate(dueDate, task.recurrence);
  const hoje = toIsoDate(today);

  for (let avancos = 0; candidato && candidato <= hoje && avancos < MAX_AVANCOS; avancos += 1) {
    const seguinte = nextDueDate(candidato, task.recurrence);
    if (!seguinte) break;
    candidato = seguinte;
  }

  return candidato;
}

/**
 * Conclui uma tarefa e, quando ela é recorrente, cria a próxima ocorrência.
 * A tarefa original permanece na base como histórico.
 */
export function completeTask(store: TaskStore, id: string, today = new Date()): CompletionResult {
  const atual = store.get(id);
  if (!atual) {
    throw new Error(`Tarefa não encontrada: ${id}`);
  }

  const concluida = store.update(id, { completed: true });

  if (concluida.recurrence === 'none' || !concluida.dueDate) {
    return { concluida };
  }

  const dueDate = proximoVencimento(concluida.dueDate, concluida, today);
  if (!dueDate) {
    return { concluida };
  }

  // `createTask` gera um id novo. Reaproveitar o id da original faria `add` recusar.
  const proxima = store.add(
    createTask({
      title: concluida.title,
      description: concluida.description,
      priority: concluida.priority,
      dueDate,
      tags: [...concluida.tags],
      recurrence: concluida.recurrence
    })
  );

  return { concluida, proxima };
}
