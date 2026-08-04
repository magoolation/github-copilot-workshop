# Issue 001 — Corrigir ordenação por prioridade

**Aberta por:** Produto
**Prioridade:** alta

## Contexto

O TaskFlow lista tarefas por prioridade para que a pessoa foque no que é mais crítico primeiro.

## Problema

`sortByPriority`, em `src/task.ts`, retorna as tarefas em ordem crescente de prioridade. O esperado é o contrário: `critical` antes de `high`, `medium` e `low`.

O sintoma aparece em dois testes, em arquivos diferentes. A causa é uma só.

## Critérios de aceite

- A ordenação é `critical`, `high`, `medium`, `low`.
- Tarefas com a mesma prioridade preservam a ordem de entrada.
- A assinatura de `sortByPriority` não muda.
- Nenhuma dependência nova.

## Validação

```bash
npm test
npm run build
```
