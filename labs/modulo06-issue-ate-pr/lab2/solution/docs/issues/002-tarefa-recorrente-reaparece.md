# Issue 002 — Tarefa recorrente some quando é concluída

**Aberta por:** Operações
**Prioridade:** alta

## Contexto

Várias tarefas do time se repetem: relatório semanal, fechamento mensal, revisão de acesso.

Hoje o TaskFlow guarda o padrão de recorrência na tarefa, mas concluir uma tarefa recorrente simplesmente a marca como concluída. A próxima ocorrência nunca aparece, e alguém precisa lembrar de recriar a tarefa na mão. Semana passada o relatório não foi enviado por causa disso.

## O que precisa acontecer

Concluir uma tarefa recorrente deve, além de marcá-la como concluída, criar a próxima ocorrência na base.

## Contrato esperado

Uma função nova em `src/lifecycle.ts`:

```ts
export interface CompletionResult {
  concluida: Task;
  proxima?: Task;
}

export function completeTask(store: TaskStore, id: string, today?: Date): CompletionResult;
```

## Critérios de aceite

- Concluir uma tarefa recorrente marca a original como concluída **e** cria a próxima ocorrência na base.
- A próxima ocorrência preserva título, prioridade, etiquetas e padrão de recorrência.
- A próxima ocorrência entra aberta, não concluída.
- Concluir uma tarefa sem recorrência não cria nada.
- A tarefa original continua na base, como histórico.
- Nenhuma dependência nova.

## Validação

```bash
npm test
npm run build
```
