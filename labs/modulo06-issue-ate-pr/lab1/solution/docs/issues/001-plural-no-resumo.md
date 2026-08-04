# Issue 001 — Resumo usa plural com uma tarefa só

**Aberta por:** Design
**Prioridade:** baixa

## Contexto

O resumo da lista aparece no topo do painel e no rodapé do e-mail diário.

## Problema

Quando existe apenas uma tarefa em um dos grupos, o texto sai no plural:

```text
1 abertas, 1 concluídas
```

Fica visivelmente errado, e é a primeira linha que a diretoria lê no e-mail.

## Critérios de aceite

- Com uma tarefa, o texto usa singular: `1 aberta, 1 concluída`.
- Com zero ou mais de uma, continua no plural: `0 abertas, 3 concluídas`.
- Os dois grupos são flexionados de forma independente: `1 aberta, 3 concluídas` é válido.
- A assinatura de `summarizeTasks` não muda.
- Nenhuma dependência nova.

## Validação

```bash
npm test
npm run build
```
