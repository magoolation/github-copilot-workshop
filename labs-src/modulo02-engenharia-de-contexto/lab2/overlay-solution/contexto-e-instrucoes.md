# Entregável — Contexto e instruções (referência)

## 1. Diagnóstico

| Teste que falha | O que ele exige | Onde a implementação atual falha |
| --- | --- | --- |
| `normalizeText > remove acentos e caixa` | `'  Documentação '` deve virar `'documentacao'` | `normalizeText` só faz `toLowerCase().trim()`. Não remove acento. |
| `queryTasks > busca por texto ignorando acentos` | buscar `documentacao` acha "Atualizar documentação" | consequência direta do item acima |
| `queryTasks > busca também nas tags` | buscar `a11y` acha as duas tarefas com essa tag | `matchesText` só olha `title` |

Duas causas, três sintomas.

## 2. Rodada sem a convenção

```text
Os testes de busca estão falhando em tests/query.test.ts. Corrija src/query.ts.
```

A resposta acertou a remoção de acento, geralmente com `normalize('NFD')` e uma expressão regular de marcas diacríticas. E parou aí.

O que ficou passando:

- Continuou pesquisando só em `title`. O teste das tags continuou vermelho, e a resposta seguinte foi "agora inclua as tags" — ou seja, duas rodadas para o que poderia ser uma.
- Em uma das tentativas, normalizou só o termo digitado e não o conteúdo da tarefa. Isso faz o teste de acento passar por coincidência (o termo do teste vem sem acento) e mantém o defeito real: buscar `documentação` **com** acento não acha nada.

Esse último é o mais instrutivo: o teste ficou verde e o software continuou errado. Sem a convenção no contexto, "normalize os dois lados da comparação" não é uma regra que o modelo tinha como conhecer.

## 3. Rodada com a convenção

```text
Objetivo: fazer a busca textual do TaskFlow cumprir a convenção do projeto.

Contexto:
- #docs/convencoes-busca.md é o contrato normativo. Ele define a normalização,
  quais campos são pesquisados e como os filtros se combinam.
- #src/query.ts é a implementação atual.
- #tests/query.test.ts tem os testes que falham.

Restrições:
- Normalize os dois lados da comparação, conforme a convenção.
- Não monte expressão regular com o texto digitado pela pessoa.
- Não adicione dependências.
- Não altere a assinatura de queryTasks nem de normalizeText.

Formato de saída:
1. Lista das regras da convenção que a implementação atual viola, uma por linha.
2. O diff.
3. Quais testes existentes passam a ficar verdes com essa mudança.
```

| Arquivo | Motivo |
| --- | --- |
| `docs/convencoes-busca.md` | É o contrato. Define normalização, campos e combinação de filtros. |
| `src/query.ts` | É o arquivo a mudar. |
| `tests/query.test.ts` | Mostra os casos concretos que precisam ficar verdes. |

Ficaram **fora** do contexto: `src/csv.ts`, `src/store.ts`, `src/render.ts`, `src/report.ts`. Nenhum tem relação com busca textual. Anexar o projeto inteiro não é "dar mais contexto": é diluir o que importa e aumentar a chance de o modelo mexer onde não deve.

O item 1 do formato de saída foi o que fez diferença: pedir a lista de violações **antes** do diff forçou a leitura completa do documento, e as duas causas apareceram na mesma rodada.

## 4. A instruction file que você criou

Caminho: `.github/instructions/tests.instructions.md`

O conteúdo está no arquivo desta pasta. Os pontos que mais mudam o resultado na prática:

- nome do `it` descrevendo comportamento observável em português;
- `makeTask` em vez de objeto `Task` montado à mão;
- `TODAY` em vez de `new Date()`;
- asserção específica em vez de `toBeTruthy`.

Por que `applyTo: "tests/**/*.ts"` está correto: essas regras só fazem sentido em teste. "Um comportamento por `it`" não significa nada em `src/`. Se eu colocasse em `.github/copilot-instructions.md`, elas seriam injetadas em toda conversa do repositório, gastando contexto em pedidos que não têm nada a ver com teste — e competindo com as regras que valem para o código de produção.

Instruction file com `applyTo` é o mecanismo certo quando a regra é **condicional ao arquivo**.

## 5. Evidência de que a instruction file mudou o resultado

Mesmo pedido nas duas rodadas: "gere um teste para o caso de a busca encontrar o termo na descrição da tarefa".

Antes:

```ts
test('should find task by description', () => {
  const tasks = [
    { id: '1', title: 'Revisar PR', description: 'Conferir a paginação', priority: 'high',
      completed: false, tags: [], recurrence: 'none' }
  ];
  const result = queryTasks(tasks, { text: 'paginacao' }, new Date());
  expect(result.items.length).toBeTruthy();
});
```

Depois:

```ts
it('encontra a tarefa pelo termo presente apenas na descrição', () => {
  const tasks = [
    makeTask({ title: 'Revisar PR', description: 'Conferir a paginação do relatório' }),
    makeTask({ title: 'Atualizar README' })
  ];

  const result = queryTasks(tasks, { text: 'paginacao' }, TODAY);

  expect(result.items.map(task => task.title)).toEqual(['Revisar PR']);
});
```

Diferenças: nome em português descrevendo comportamento; `it` em vez de `test`; `makeTask` em vez de objeto montado na mão; `TODAY` em vez de `new Date()`; asserção sobre o resultado esperado em vez de `toBeTruthy`; e um segundo item na lista para provar que o filtro exclui o que não casa — sem ele, o teste passaria mesmo se a busca retornasse tudo.

A versão final está em `tests/query-descricao.test.ts`.

## 6. Quando usar cada mecanismo

| Mecanismo | Quando vale a pena | Quando é exagero |
| --- | --- | --- |
| Referência de arquivo no chat (`#arquivo`) | Regra pontual, válida só para este pedido. Custo zero de manutenção. | Quando é a terceira vez que você cola a mesma coisa. Aí virou instrução. |
| `.github/copilot-instructions.md` | Regra que vale para qualquer conversa no repositório: idioma, proibição de `any`, política de dependência. | Regra específica de um tipo de arquivo. Ela vai gastar contexto em toda conversa. |
| Instruction file com `applyTo` | Regra condicional ao arquivo: testes, migrações, infraestrutura. | Projeto com um tipo só de arquivo, onde `applyTo` não discrimina nada. |
| Documento de convenção em `docs/` | Contrato normativo, longo, que também serve para pessoas e vira referência em revisão de PR. | Regra de três linhas. Ela cabe direto na instruction file. |

A escolha não é sobre o que é mais moderno: é sobre **escopo** e **custo de contexto**.
