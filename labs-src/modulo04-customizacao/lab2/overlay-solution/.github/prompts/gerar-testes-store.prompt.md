---
description: "Gerar a suíte de testes do TaskStore, cobrindo os métodos e as invariantes que atravessam métodos"
---
Você vai gerar a suíte de testes de `src/store.ts`.

## Antes de escrever qualquer teste

1. Leia `src/store.ts` inteiro, inclusive o comentário do topo da classe.
2. Escreva a lista de **invariantes** da classe: as coisas que precisam continuar verdadeiras depois de qualquer operação. O comentário do topo declara pelo menos uma.
3. Escreva a lista de comportamentos por método.
4. Só então gere os testes.

## Cobertura obrigatória

Para cada método público: caminho feliz, entrada inválida e o efeito sobre as estruturas internas observáveis por outros métodos.

E, obrigatoriamente, **um teste por invariante, exercitando a sequência de operações que pode quebrá-la**. Teste que chama um método isolado não pega quebra de invariante.

No mínimo, cubra estas sequências:

- criar com tags, depois **trocar** as tags, depois buscar pela tag antiga e pela nova;
- criar com tags, depois **remover** a tarefa, depois buscar por cada uma das tags que ela tinha;
- criar duas tarefas com a mesma tag, remover uma, e conferir que a outra continua encontrável;
- remover a única tarefa de uma tag e conferir o catálogo de tags depois disso;
- atualizar sem informar tags e conferir que as tags anteriores continuam valendo.

## Restrições

- Use `makeTask` de `tests/fixtures.ts`. Não monte objeto `Task` na mão.
- Um comportamento por `it`. Nome em português, descrevendo o comportamento observável.
- Não altere `src/`. Se um teste falhar, **reporte como possível bug** e siga.
- Não adicione dependências.
- Não teste método privado. Teste a invariante pelo efeito observável em `byTag`, `all` e `tags`.

## Formato de saída

1. Invariantes identificadas.
2. Comportamentos por método.
3. A suíte de testes.
4. Resultado da execução, com os testes que falharam.
5. Para cada falha: é erro no teste ou bug no código? Justifique.
