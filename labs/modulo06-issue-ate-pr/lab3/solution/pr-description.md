# Entregável — Descrição de pull request (referência)

## Antes: o plano

```text
0. NÃO planejar correção ainda. O chamado descreve sintomas, não causas, e o
   cliente afirma que "parece o mesmo problema". Isso é hipótese dele, não dado.
1. Reproduzir os dois relatos com npm start e registrar os números observados.
2. Para cada relato, escrever um teste que falha ANTES de qualquer correção.
3. Só depois de os dois testes vermelhos existirem, decidir se é um bug ou dois.
4. Corrigir um de cada vez, conferindo que o teste do outro continua vermelho.
5. Restaurar a cobertura de regressão dos módulos afetados.
6. Validar tudo e escrever o PR.
```

O passo 4 é o que confirma independência: se corrigir A também deixasse o teste de B verde, seriam o mesmo bug. Não deixou.

---

# PR: Corrige duas falhas independentes no filtro por etiqueta

Closes #101

## Resumo

O painel mostrava etiqueta sem tarefa nenhuma no seletor de filtros, e o filtro por etiqueta trazia tarefas de etiquetas diferentes. São dois defeitos independentes, em dois arquivos diferentes, com o mesmo sintoma aparente.

## São dois problemas, não um

O chamado dizia "para a gente parece o mesmo: o filtro por etiqueta está trazendo tarefa que não devia". A hipótese era razoável e estava errada.

| Relato | Causa raiz | Arquivo |
| --- | --- | --- |
| A — etiqueta fantasma no seletor | `TaskStore.remove` apaga a tarefa mas não remove o id do índice invertido. O balde da etiqueta fica vazio e continua no catálogo. | `src/store.ts` |
| B — filtro traz etiqueta errada | `filterByTag` compara com `startsWith` em vez de igualdade. Buscar `doc` casa com `docs`. | `src/task.ts` |

Corrigir A não afeta B, e vice-versa. Confirmei rodando cada correção isolada com o teste da outra ainda vermelho.

Vale registrar o que mascarou o relato A por um tempo: `byTag` faz `this.tasks.get(id)` e ignora id que não existe mais. Ou seja, a busca **funciona** apesar do índice inconsistente. O vazamento aparece em `tags()`, que lê as chaves do índice direto. Uma inconsistência de estado interno pode ficar escondida atrás de um caminho defensivo e vazar por outro.

## Mudanças

| Arquivo | Mudança | Por quê |
| --- | --- | --- |
| `src/store.ts` | `remove` volta a chamar `unindexTags` antes de apagar | Mantém a invariante declarada no comentário do topo da classe |
| `src/task.ts` | `filterByTag` volta a usar igualdade de etiqueta | Filtro por etiqueta é exato, não por prefixo |
| `tests/store.test.ts` | Restaurado, com cobertura de índice após remoção | Regressão |
| `tests/task.test.ts` | Restaurado, com cobertura de `filterByTag` | Regressão |

## Reprodução

Antes:

```text
A etiqueta "seguranca" ainda aparece no filtro: sim
Tarefas retornadas pelo filtro "doc": 2
```

Depois:

```text
A etiqueta "seguranca" ainda aparece no filtro: nao
Tarefas retornadas pelo filtro "doc": 0
```

## Como validar

```bash
npm run lab:test  -- 6/3
npm run lab:build -- 6/3
npm run lab:lint  -- 6/3
npm run lab:start -- 6/3
```

## Casos de borda cobertos

| Caso | Comportamento |
| --- | --- |
| remover a única tarefa de uma etiqueta | a etiqueta some do catálogo |
| remover uma de duas tarefas com a mesma etiqueta | a etiqueta continua no catálogo e a outra tarefa continua encontrável |
| remover id inexistente | retorna `false`, nada muda |
| filtrar por prefixo de etiqueta existente (`doc`) | nenhum resultado |
| filtrar por etiqueta exata com caixa e espaços (`  DOCS `) | encontra |
| trocar as etiquetas de uma tarefa | a antiga deixa de encontrar, a nova encontra |

O penúltimo é o que impede a "correção" ingênua de trocar `startsWith` por igualdade sem normalizar.

## Riscos

Baixo, com uma observação de comportamento: quem se acostumou a digitar prefixo no filtro e receber resultado vai achar que o filtro parou de funcionar. Isso é o defeito sendo corrigido, não uma regressão — mas é perceptível. Se busca por prefixo for desejada, é funcionalidade nova, com nome próprio, e não o comportamento silencioso do filtro exato.

Onde apareceria primeiro: no painel, no primeiro filtro digitado.

## Rollback

Reverter o commit devolve os dois defeitos. Nenhum dado é afetado: as duas correções são de leitura e de estado em memória.

---

## Revisão automatizada

Ferramenta usada: agente `code-reviewer`.

| Achado | Você concordou? | O que fez |
| --- | --- | --- |
| "`byTag` filtra tarefa inexistente — isso mascara inconsistência do índice" | Sim, achado real | Não alterei nesta correção. É defesa útil, e removê-la agora transformaria um bug silencioso em exceção em produção. Registrei na descrição e abri issue para avaliar um modo estrito em desenvolvimento. |
| "Faltou testar remoção concorrente" | Não, fora de escopo | O `TaskStore` é síncrono e em memória, sem concorrência possível no modelo atual. |
| "Considerar usar `Set` em vez de `Array` para tags" | Não | Mudaria o tipo público `Task.tags`, que atravessa CSV, render e relatório. Nada a ver com o chamado. |

O primeiro achado é o mais valioso do PR e não vira código agora — vira issue. Nem todo achado legítimo pertence a este PR.

## Autoavaliação do ciclo

**Onde ajudou mais:** na reprodução. Colar a saída da aplicação e pedir "quantos defeitos distintos explicam estes números, e por quê" produziu a separação em dois logo na primeira rodada.

**Onde atrapalhou:** ao pedir a correção sem reproduzir antes, a primeira sugestão foi mexer em `byTag` — que é onde o sintoma aparece, não onde ele nasce. Reproduzir e escrever o teste primeiro é o que impede corrigir o lugar errado com sucesso aparente.
