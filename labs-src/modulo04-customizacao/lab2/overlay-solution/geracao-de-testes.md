# Entregável — Geração de testes por artefato reutilizável (referência)

## 1. Ponto de partida

```text
=== Busca por etiqueta depois de reetiquetar ===
Etiquetas conhecidas: a11y, code-review, docs, gestao, inventario
Tarefas com a tag "inventario": 1
Tarefas com a tag "patrimonio": 0
```

Está errado. A tarefa foi reetiquetada de `inventario` para `patrimonio`. O correto seria:

```text
Etiquetas conhecidas: a11y, code-review, docs, gestao, patrimonio
Tarefas com a tag "inventario": 0
Tarefas com a tag "patrimonio": 1
```

Três coisas erradas ao mesmo tempo: a tag antiga ainda encontra a tarefa, a nova não encontra, e o catálogo de etiquetas ficou desatualizado.

## 2. Contrato do TaskStore

| Método | O que promete | Invariante que precisa continuar valendo |
| --- | --- | --- |
| `add` | Guarda a tarefa, normaliza as tags, recusa id duplicado | Toda tag da tarefa passa a apontar para ela no índice |
| `get` | Devolve a tarefa por id, ou `undefined` | — |
| `update` | Aplica o patch preservando o id, normaliza tags quando informadas | Depois de trocar tags, só as tags novas apontam para a tarefa |
| `remove` | Remove e informa se existia | Nenhuma tag continua apontando para a tarefa removida |
| `byTag` | Devolve as tarefas de uma tag, ignorando caixa | Nunca devolve tarefa que não tem a tag |
| `tags` | Devolve o catálogo ordenado | Não contém tag sem nenhuma tarefa |

A invariante que atravessa tudo está no comentário do topo do arquivo: **"qualquer escrita precisa manter o índice sincronizado com `tasks`"**. Ela não pertence a nenhum método isolado, e é exatamente por isso que ela é a que quebra.

## 3. O prompt file que você criou

Caminho: `.github/prompts/gerar-testes-store.prompt.md`. O conteúdo está nesta pasta.

As duas partes que fizeram diferença:

- exigir a lista de **invariantes** antes de qualquer teste;
- exigir **um teste por invariante, exercitando a sequência de operações que pode quebrá-la**, com as sequências mínimas listadas.

Por que um prompt file e não só um prompt no chat: porque esse pedido vai se repetir. Toda classe com estrutura interna derivada — índice, cache, contador, agregado — tem o mesmo problema e precisa do mesmo tipo de teste. No chat, esse conhecimento morre com a janela de contexto. Em `.github/prompts/`, ele fica versionado, revisável em PR e disponível para quem entrar no time depois.

## 4. A instruction file

Reusei a `tests.instructions.md` do módulo anterior, sem alterar. Ela cuida da **forma** do teste — nome em português, `makeTask`, `TODAY`, uma asserção específica. O prompt file cuida do **conteúdo** — quais casos precisam existir.

Essa separação é a decisão de design do laboratório: forma é regra permanente e condicional ao arquivo, então é instruction file com `applyTo`. Conteúdo é uma tarefa que você invoca quando quer, então é prompt file. Misturar os dois faz a instruction file crescer sem parar e ser injetada em conversas onde ela não tem nada a fazer.

## 5. Testes gerados

Primeira rodada, com prompt genérico (`/gerar-testes` para `src/store.ts`): **6 testes**. Todos passaram.

O que faltava: os seis testavam um método por vez. `add` guarda, `get` devolve, `update` altera o título, `remove` devolve `true`, `byTag` acha, `tags` ordena. Cobertura aparentemente razoável, e o bug passou intacto — porque ele só aparece na **sequência** `add` seguido de `update` seguido de `byTag`.

O que precisei pedir explicitamente: as sequências de operações. Foi isso que virou a seção "Cobertura obrigatória" do prompt file. Segunda rodada: **9 testes**, três deles vermelhos.

Vale registrar a lição: um gerador de testes sem direcionamento cobre método a método, porque é isso que ele vê no arquivo. Invariante que atravessa métodos não está escrita em lugar nenhum que ele possa inferir — exceto no comentário do topo, que foi por isso que o prompt file manda ler.

## 6. O que os testes revelaram

| Teste | Resultado | O que isso significa |
| --- | --- | --- |
| `mantém o índice sincronizado ao trocar as tags` | vermelho | A tag antiga continua encontrando a tarefa |
| `não deixa tag órfã no catálogo` (após update) | vermelho | `tags()` ainda lista a tag antiga |
| `a tag nova encontra a tarefa depois do update` | vermelho | A tag nova nunca foi indexada |
| `mantém o índice sincronizado ao remover` | verde | `remove` está correto |
| demais | verde | — |

Erro no código, não no teste. Confirmado pela saída da aplicação, que mostra o mesmo comportamento sem nenhum teste envolvido.

Repare no contraste entre `remove` e `update`: `remove` chama `unindexTags` antes de apagar. `update` não chama nem `unindexTags` nem `indexTags`. Alguém implementou a manutenção do índice em dois dos três caminhos de escrita.

## 7. Correção

Causa raiz: `TaskStore.update` grava a tarefa nova em `tasks` sem tocar em `tagIndex`. As tags antigas continuam apontando para a tarefa e as novas nunca são registradas.

Diff, em resumo: antes de gravar, remover o id do índice usando as tags **antigas**; depois de gravar, indexar usando as tags **novas**.

```ts
this.unindexTags(id, current.tags);
this.tasks.set(id, updated);
this.indexTags(id, updated.tags);
```

A ordem importa: desindexar precisa usar `current.tags`, não `updated.tags`. Usar as tags novas para desindexar deixaria a tag antiga órfã no índice — que é o bug original com outra roupa.

## 8. Iteração no prompt file

O que mudei depois da primeira rodada:

- passo obrigatório de listar invariantes **antes** de gerar teste;
- exigência de um teste por invariante, exercitando a sequência que pode quebrá-la;
- a lista das cinco sequências mínimas;
- proibição de testar método privado, com a orientação de observar o efeito por `byTag`, `all` e `tags`.

O que a segunda rodada cobriu que a primeira não cobria: as três quebras de invariante. Além disso, o teste "criar duas tarefas com a mesma tag, remover uma, conferir que a outra continua encontrável" apareceu sozinho e é um caso que eu não tinha pensado — ele protege contra uma correção ingênua que apagasse o balde inteiro da tag em vez de remover só um id.

É esse acúmulo que justifica o artefato existir: o prompt file da segunda rodada é melhor que qualquer prompt que eu escreveria de improviso, porque ele contém o que deu errado na primeira.

## 9. Validação

```bash
npm run lab:test  -- 4/2
npm run lab:build -- 4/2
npm run lab:start -- 4/2   # "inventario": 0 e "patrimonio": 1
npm run lab:check -- 4/2
```

```text
Test Files  7 passed (7)
      Tests  70 passed (70)
```
