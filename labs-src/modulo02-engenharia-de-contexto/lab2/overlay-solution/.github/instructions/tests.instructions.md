---
applyTo: "tests/**/*.ts"
---
# Instruções para testes

Estas regras valem apenas para arquivos de teste. Elas existem porque teste ruim custa mais caro que código ruim: ele dá falsa confiança e ninguém revisa.

## Estrutura

- Use Vitest com `describe` e `it` importados explicitamente. Não use globais.
- Um `describe` por unidade de comportamento, não um por arquivo de código.
- O nome do `it` descreve o comportamento observável em português, na terceira pessoa: "não considera atrasada a tarefa concluída". Nunca "testa isOverdue".
- Um comportamento por `it`. Se precisar de "e" no nome, provavelmente são dois testes.

## Dados de teste

- Crie tarefas com `makeTask` de `tests/fixtures.ts`. Não monte objeto `Task` na mão.
- Passe para `makeTask` apenas os campos que o teste realmente usa. O resto é ruído.
- Para qualquer coisa que dependa de "hoje", use a constante `TODAY` de `tests/fixtures.ts`. Nunca `new Date()` sem argumento: um teste assim passa hoje e falha em janeiro.

## Asserções

- Prefira asserção sobre o valor específico (`toBe`, `toEqual`) em vez de `toBeTruthy`.
- Ao verificar objeto parcial, use `toMatchObject` em vez de comparar campo por campo.
- Uma asserção principal por teste. Asserção de apoio é aceitável quando prova o mesmo comportamento.
- Não teste detalhe de implementação. Teste o que a função promete.

## Cobertura

- Para cada regra de negócio: um caso positivo, um negativo e os limites relevantes.
- Caso de borda que a equipe decidiu não tratar não vira teste. Vira comentário explicando a decisão.
