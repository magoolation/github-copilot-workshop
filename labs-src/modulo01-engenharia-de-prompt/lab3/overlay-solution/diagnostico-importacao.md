# Entregável — Diagnóstico da importação (referência)

## 1. O que você observou

| Linha do CSV | Esperado | Observado |
| --- | --- | --- |
| 3 `Corrigir contraste do botão,critical,2026-06-01,"a11y,ui",none` | tags `a11y` e `ui`, recorrência `none` | tags `"a11y`, recorrência `ui"` |
| 4 `Publicar changelog,urgentissima,...` | linha rejeitada com problema reportado | tarefa importada com prioridade `urgentissima` |
| 5 `"Migrar relatório, fase 2",medium,...` | título `Migrar relatório, fase 2`, prioridade `medium` | título `"Migrar relatório`, prioridade `fase 2"` |
| Resumo | 4 tarefas importadas, 1 problema | 5 tarefas importadas, 0 problemas |

Além disso, no relatório a soma da distribuição por prioridade não fecha com o total: `critical=1 high=1 medium=0 low=1` soma 3, mas `Total: 5`. As tarefas com prioridade inválida desaparecem da distribuição porque a chave não existe no agrupamento.

## 2. Quantos defeitos distintos existem?

**Três.** É o ponto central deste laboratório: o sintoma visível ("a importação está errada") é único, mas as causas não são.

1. O parser de linha não entende campo entre aspas.
2. A importação não valida a prioridade e força o tipo com `as TaskPriority`.
3. A importação não confere a quantidade de colunas, então uma linha malformada é aceita silenciosamente.

O terceiro é o mais perigoso: ele é o que transforma os outros dois em corrupção silenciosa em vez de erro visível.

## 3. Prompt de investigação

```text
Objetivo: mapear todos os defeitos do fluxo de importação de CSV do TaskFlow.

Contexto:
- Entrada: data/tarefas.csv (colado abaixo).
- Saída observada de `npm start` (colada abaixo).
- O contrato do formato está no cabeçalho: title,priority,dueDate,tags,recurrence.
- Tags são separadas por vírgula DENTRO do campo, então o campo vem entre aspas.

<colar o CSV>
<colar a saída>

Restrições:
- Não altere nenhum arquivo agora.
- Não pare no primeiro defeito. Quero a lista completa, mesmo que pareçam variações do mesmo problema.
- Para cada defeito, diga se ele causa erro visível ou corrupção silenciosa.
- Não sugira biblioteca de CSV. Preciso entender o que está errado no código atual.

Formato de saída:
| # | defeito | causa raiz | arquivo | erro visível ou silencioso |
```

A restrição "não pare no primeiro defeito" é o que mais muda a resposta aqui. Sem ela, é comum receber só a correção das aspas.

## 4. Causas raiz

| Defeito | Causa raiz | Onde |
| --- | --- | --- |
| Campo entre aspas quebrado | `parseCsvLine` faz `line.split(',')`, sem estado de "dentro de aspas" | `src/csv.ts`, `parseCsvLine` |
| Prioridade inválida aceita | `priority as TaskPriority` desliga a verificação do compilador em vez de validar em tempo de execução | `src/csv.ts`, `importTasksFromCsv` |
| Linha malformada aceita | não há comparação entre `fields.length` e `CSV_HEADER.length` | `src/csv.ts`, `importTasksFromCsv` |

O `as` é a lição transversal: ele silencia o compilador sem transformar dado desconhecido em dado válido. Validação de entrada precisa acontecer em tempo de execução.

## 5. Casos de borda que a correção precisa cobrir

- [x] Campo entre aspas contendo vírgula.
- [x] Aspas literal dentro de campo entre aspas, escrita como `""`.
- [x] Campo vazio no meio da linha (`a,,c`).
- [x] Coluna de recorrência vazia, que deve virar `none`.
- [x] Prioridade fora do domínio, que deve gerar problema reportado e não importar a linha.
- [x] Recorrência fora do domínio, mesmo tratamento.
- [x] Número de colunas diferente do cabeçalho.
- [x] Linhas em branco no meio ou no fim do arquivo, que devem ser ignoradas.
- [x] Cabeçalho diferente do esperado, que aborta a importação com problema reportado.

Decidi **não** tratar: quebra de linha dentro de campo entre aspas (CSV multilinha) e separador diferente de vírgula. Os dois exigiriam um parser com máquina de estados sobre o arquivo inteiro em vez de linha por linha, e nenhum arquivo real do time usa isso. Está registrado como limitação conhecida, não como esquecimento.

## 6. Prompt de correção

```text
Objetivo: corrigir os três defeitos do fluxo de importação de CSV listados abaixo.

<colar a tabela de causas raiz>

Restrições:
- Não adicione dependências. Implemente o parser à mão.
- Mantenha as assinaturas de parseCsvLine, importTasksFromCsv e exportTasksToCsv.
- Não use `as` para converter texto em TaskPriority ou RecurrencePattern. Valide em tempo
  de execução usando isTaskPriority e isRecurrencePattern, que já existem em src/types.ts.
- Toda linha rejeitada precisa gerar um item em `issues` com o número da linha do arquivo.
- exportTasksToCsv precisa proteger com aspas os campos que contenham vírgula ou aspas,
  para que exportar e importar de volta produza o mesmo dado.

Formato de saída:
1. O diff por arquivo.
2. A lista de casos de borda cobertos.
3. Os testes que você recomenda, com o nome de cada um.
```

## 7. Testes escritos

`tests/csv.test.ts` foi removido desta pasta de propósito. A suíte de referência está de volta nesta solução e cobre:

- `parseCsvLine`: campos simples, vírgula entre aspas, aspas escapadas, campo vazio.
- `importTasksFromCsv`: linha válida, tags entre aspas, prioridade inválida, título vazio, contagem de colunas, cabeçalho inesperado, recorrência vazia, linhas em branco.
- `exportTasksToCsv`: proteção com aspas e ida e volta preservando título e tags.

O teste de ida e volta (`exportar` e depois `importar`) é o que dá mais garantia por linha escrita: ele cobre os dois lados do formato de uma vez.

## 8. Validação

```bash
npm run lab:test  -- 1/3
npm run lab:build -- 1/3
npm run lab:start -- 1/3   # deve mostrar 4 tarefas importadas e 1 problema na linha 4
```
