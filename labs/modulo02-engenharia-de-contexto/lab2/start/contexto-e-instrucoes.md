# Entregável — Contexto e instruções

## 1. Diagnóstico

Rode `npm run lab:test -- 2/2` e liste os testes vermelhos.

| Teste que falha | O que ele exige | Onde a implementação atual falha |
| --- | --- | --- |
|  |  |  |

## 2. Rodada sem a convenção

Peça a correção **sem** referenciar `docs/convencoes-busca.md`.

Prompt usado:

```text

```

O que a resposta cobriu e o que deixou passar:

<!-- Verifique especialmente: os dois lados da comparação foram normalizados? Quais campos passaram a ser pesquisados? -->

## 3. Rodada com a convenção

Prompt usado:

```text

```

Arquivos no contexto e por quê:

| Arquivo | Motivo |
| --- | --- |
|  |  |

Arquivos que você deliberadamente **não** colocou no contexto, e por quê:

<!-- Contexto irrelevante custa espaço e atenção. Justifique o que ficou fora. -->

## 4. A instruction file que você criou

Caminho: `.github/instructions/tests.instructions.md`

Conteúdo:

```markdown

```

Por que o `applyTo` que você escolheu está correto:

<!-- A qual conjunto de arquivos ela precisa se aplicar? E por que não a todo o projeto? -->

## 5. Evidência de que a instruction file mudou o resultado

Gere um teste novo para o caso "busca encontra o termo na descrição da tarefa", **antes** e **depois** de criar a instruction file.

Antes:

```ts

```

Depois:

```ts

```

Diferença observada:

<!-- Nome do teste, idioma, uso de fixtures, tamanho, data fixa em vez de new Date()... -->

## 6. Quando usar cada mecanismo

| Mecanismo | Quando vale a pena | Quando é exagero |
| --- | --- | --- |
| Referência de arquivo no chat (`#arquivo`) |  |  |
| `.github/copilot-instructions.md` |  |  |
| Instruction file com `applyTo` |  |  |
| Documento de convenção em `docs/` |  |  |
