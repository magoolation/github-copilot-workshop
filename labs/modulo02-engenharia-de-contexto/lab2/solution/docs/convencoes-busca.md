# Convenções de busca

Este documento é normativo para qualquer busca textual no TaskFlow.

## Normalização

Antes de comparar, todo texto — tanto o que a pessoa digitou quanto o conteúdo da tarefa — passa pela mesma normalização:

1. Decompor os caracteres acentuados (`NFD`) e remover as marcas de acento.
2. Converter para caixa baixa.
3. Remover espaços das pontas.

Consequência prática: `Documentação`, `documentacao`, `DOCUMENTAÇÃO` e `  documentaçao ` são todos equivalentes na busca. Uma pessoa que digita sem acento precisa encontrar a tarefa que foi cadastrada com acento. Esse é o caso mais comum no time de suporte e é o motivo desta regra existir.

## Campos pesquisados

A busca por texto olha, na ordem:

1. `title`
2. `description`
3. cada item de `tags`

Basta um campo conter o termo para a tarefa entrar no resultado. A comparação é por conteúdo (`inclui`), não por igualdade.

## Combinação de filtros

Todos os filtros de uma consulta são combinados com **E** lógico:

- `text` precisa casar como descrito acima.
- `tags` exige que a tarefa tenha **todas** as tags informadas.
- `priorities` exige que a prioridade esteja na lista.
- `status` filtra por `all`, `open`, `completed` ou `overdue`.

## Paginação

- `page` começa em **1**, não em 0.
- Página acima do total é limitada à última página existente.
- `pageCount` é no mínimo 1, mesmo quando não há resultado.

## O que não fazer

- Não use expressão regular montada com o texto digitado pela pessoa. Termo de busca é entrada não confiável.
- Não normalize só um dos lados da comparação.
- Não adicione dependência de busca. A normalização nativa do JavaScript resolve.
