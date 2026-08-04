# Entregável — Prompt antes e depois (referência)

Este é um exemplo de resposta completa. A sua não precisa ser igual, mas precisa ter os mesmos elementos.

## 1. Prompt ruim

```text
arruma isso
```

## 2. O que a resposta do prompt ruim trouxe

O Copilot não sabia qual era "isso". Ele pediu esclarecimento ou escolheu um arquivo aberto por conta própria. Quando escolheu, propôs mudanças amplas: renomear variáveis, extrair funções e "melhorar" código que não tinha problema nenhum. Nada disso resolvia o teste que falha.

## 3. Prompt de diagnóstico

```text
Objetivo: descobrir a causa raiz da falha do teste "coloca a prioridade mais crítica primeiro".

Contexto: projeto TaskFlow em TypeScript. A função sortByPriority está em src/task.ts.
O teste está em tests/task.test.ts. Os pesos de prioridade estão em src/types.ts,
em PRIORITY_WEIGHT. A saída de `npm test` está abaixo:

<colar aqui a saída do teste que falhou>

Restrições:
- Não altere nenhum arquivo agora. Quero apenas o diagnóstico.
- Não proponha refatoração de nada que não esteja causando a falha.

Formato de saída:
1. Causa raiz em uma frase.
2. A linha exata responsável.
3. Qual comportamento o teste espera e qual o código entrega.
```

## 4. Diagnóstico recebido

A comparação está invertida. `PRIORITY_WEIGHT[a.priority] - PRIORITY_WEIGHT[b.priority]` ordena do menor peso para o maior, ou seja `low` primeiro. O comentário da função e o teste dizem o contrário: `critical` precisa vir primeiro.

Isso confere com a saída do teste, que recebeu `['low', 'medium', 'high', 'critical']` no lugar de `['critical', 'high', 'medium', 'low']`.

## 5. Prompt de correção

```text
Objetivo: corrigir sortByPriority em src/task.ts para ordenar da prioridade mais alta
para a mais baixa.

Restrições:
- Menor alteração possível. Uma linha, se der.
- Não mude a assinatura da função.
- Preserve a ordem de entrada quando a prioridade empatar, porque existe teste para isso.
- Não altere nenhum outro arquivo.
- Não adicione dependências.

Formato de saída:
1. O diff proposto.
2. Por que ele preserva o empate.
3. O comando para validar.
```

## 6. Diferença percebida

- **Prompt ruim**: resposta genérica, escopo indefinido, risco de mudar o que estava certo.
- **Prompt de diagnóstico**: resposta curta e verificável. Ela aponta uma linha e cita o comportamento esperado, então dá para conferir sem ler todo o código.
- **Prompt de correção**: diff mínimo. As restrições explícitas ("uma linha", "não mude a assinatura", "preserve o empate") impediram a refatoração oportunista que o primeiro prompt provocou.

O ganho não veio de um modelo melhor. Veio de dizer o objetivo, dar o contexto certo, limitar o escopo e pedir um formato de saída conferível.

## 7. Comandos usados para validar

```bash
npm run lab:test  -- 1/1
npm run lab:build -- 1/1
```

## Observação sobre a correção

A correção é inverter os operandos da subtração:

```ts
return PRIORITY_WEIGHT[b.priority] - PRIORITY_WEIGHT[a.priority];
```

O `src/task.ts` desta pasta usa uma variação que também resolve o empate de forma explícita, sem depender da estabilidade do `Array.prototype.sort`. As duas respostas passam nos testes. Inverter a subtração é a correção mínima, e é a resposta esperada neste laboratório.
