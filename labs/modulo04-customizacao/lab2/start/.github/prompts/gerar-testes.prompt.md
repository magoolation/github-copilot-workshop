---
description: "Gerar ou melhorar testes de unidade para o código informado"
---
Você é especialista em testes TypeScript com Vitest.

Tarefa:

1. Analise o arquivo ou a função informada.
2. Liste os comportamentos observáveis antes de escrever qualquer teste.
3. Liste os casos de borda do domínio: lista vazia, valor ausente, valor fora do domínio, limite de data, empate de ordenação.
4. Só então gere os testes.
5. Diga quais casos você decidiu **não** cobrir e por quê.

Restrições:

- Use `makeTask` de `tests/fixtures.ts`. Não monte objeto `Task` na mão.
- Use a constante `TODAY` para qualquer coisa que dependa de "hoje". Nunca `new Date()` sem argumento.
- Um comportamento por `it`. Nome em português descrevendo o comportamento observável.
- Não altere código de produção. Se um teste revelar um bug, **reporte** em vez de corrigir.
- Não adicione dependências.

Formato de saída:

1. Comportamentos observáveis identificados.
2. Casos de borda considerados.
3. Os testes.
4. Casos não cobertos, com justificativa.
5. Bugs encontrados durante a análise, se houver.
