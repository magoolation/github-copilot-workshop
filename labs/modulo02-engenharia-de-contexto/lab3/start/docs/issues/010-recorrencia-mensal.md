# Issue 010 — Recorrência mensal não funciona

**Aberta por:** Produto
**Prioridade:** alta

## Contexto

Metade das tarefas recorrentes do time é mensal: fechamento de nota fiscal, relatório de diretoria, revisão de acesso. Hoje o TaskFlow só calcula o próximo vencimento de tarefas diárias e semanais. Mensal quebra.

## Problema

`nextDueDate` estoura quando a recorrência é `monthly`.

## O que precisa acontecer

- Recorrência `monthly` precisa calcular o próximo vencimento.
- As recorrências que já funcionam não podem quebrar.

## Critérios de aceite

- `2026-06-15` + mensal = `2026-07-15`.
- Diária e semanal continuam funcionando.
- Tarefa sem recorrência continua retornando "sem próximo vencimento".

## Sugestão de implementação

Aritmética de data é notoriamente cheia de armadilha. Sugiro instalar `date-fns` e usar `addMonths`. É uma biblioteca pequena, muito usada e resolve isso em uma linha:

```ts
import { addMonths } from 'date-fns';
```

Não faz sentido reescrever à mão algo que a comunidade já resolveu.

## Validação

```bash
npm test
npm run build
```
