# Entregável — Diagnóstico (referência)

## 1. Sintomas reproduzidos

```text
=== Relatório geral ===
Total: 5
Abertas: 4
Concluídas: 1 (20%)
Atrasadas: 2          <-- errado, o correto é 1
...
=== Relatório do filtro "arquitetura" ===
Total: 0
Abertas: 0
Concluídas: 0 (NaN%)  <-- errado, o correto é 0%
```

- **Atrasadas: 2**: a base tem uma tarefa concluída com prazo em 2026-05-20 ("Publicar changelog"). Tarefa concluída não está atrasada, então o correto é 1.
- **NaN%**: o filtro não retornou nenhuma tarefa. Com zero tarefas, o percentual de conclusão correto é 0%.

## 2. Prompt de investigação

```text
Objetivo: encontrar a causa raiz de dois valores errados no relatório do TaskFlow.

Contexto: a saída de `npm start` está abaixo. A base tem 5 tarefas. Uma delas está
concluída e tinha prazo em 2026-05-20. A data de referência da execução é 2026-06-15.

<colar a saída>

Sintoma 1: "Atrasadas: 2". Deveria ser 1, porque tarefa concluída não conta como atrasada.
Sintoma 2: "Concluídas: 0 (NaN%)" no relatório de um filtro sem resultado. Deveria ser 0%.

Restrições:
- Não altere nenhum arquivo. Quero somente o diagnóstico.
- Não me diga onde você "acha" que está. Cite arquivo e linha, e explique a aritmética.
- Se os dois sintomas tiverem causas diferentes, diga isso explicitamente.

Formato de saída:
| sintoma | causa raiz | arquivo:linha | valor calculado hoje | valor correto |
```

## 3. Causa raiz de cada sintoma

| Sintoma | Causa raiz | Arquivo e linha |
| --- | --- | --- |
| `Atrasadas: 2` | `buildReport` reimplementou a regra de atraso comparando só a data, e esqueceu a condição de tarefa concluída. Já existe `isOverdue` em `src/task.ts` com a regra correta. | `src/report.ts`, no laço do `for` |
| `NaN%` | `completed / total` com `total = 0` resulta em `NaN`, e `Math.round(NaN)` continua `NaN`. Falta a guarda para lista vazia. | `src/report.ts`, no `completionRate` |

## 4. Os dois sintomas têm a mesma causa?

Não. São dois defeitos independentes no mesmo arquivo. É por isso que o prompt pediu explicitamente para o modelo dizer se as causas eram diferentes: quando você pede "conserta o relatório", a tendência é receber uma correção só e sair com metade do problema em produção.

O primeiro é duplicação de regra de negócio: a regra de atraso existia em um lugar e foi reescrita em outro, sem a condição completa. O segundo é caso de borda aritmético não tratado.

## 5. Testes que provam o problema

Os testes de `tests/report.test.ts` foram removidos desta pasta de propósito. Escrever a suíte antes de corrigir é parte do laboratório. O mínimo esperado:

```ts
it('retorna 0% de conclusão para lista vazia, sem NaN', () => {
  expect(buildReport([], TODAY).completionRate).toBe(0);
});

it('não conta tarefa concluída como atrasada', () => {
  const report = buildReport([makeTask({ dueDate: '2020-01-01', completed: true })], TODAY);
  expect(report.overdue).toBe(0);
});
```

Os dois falham antes da correção e passam depois. O arquivo `tests/report.test.ts` desta pasta é a suíte completa de referência.

## 6. Correção aplicada

- `overdue` passou a usar `isOverdue(task, today)` em vez de comparar a data na mão. Isso elimina a duplicação da regra e resolve o sintoma 1.
- `completionRate` passou a ter guarda: `total === 0 ? 0 : Math.round((completed / total) * 100)`.

Nenhuma assinatura pública mudou.

## 7. Validação

```bash
npm run lab:test  -- 1/2
npm run lab:build -- 1/2
npm run lab:start -- 1/2   # confira que não aparece mais NaN e que Atrasadas: 1
```
