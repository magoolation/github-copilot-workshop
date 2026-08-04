# Lab 3 — Importação que corrompe dados sem avisar

**Objetivo:** usar prompt para investigar um defeito que se manifesta como vários sintomas diferentes, decidir quais casos de borda tratar e defender essa decisão.

**Tempo sugerido:** 40 minutos

## Preparação

```bash
npm run lab -- 1/3
code labs/modulo01-engenharia-de-prompt/lab3/work
```

Para recomeçar do zero: `npm run lab -- 1/3 --reset`

## Cenário

O time de operações passou a importar tarefas por CSV. Chegou este relato:

> A importação "funciona", mas os dados chegam errados na base. Ninguém confia mais no relatório. O arquivo que a gente usa está em `data/tarefas.csv`. Não aparece nenhum erro na tela, o que é o pior de tudo: a gente só descobre depois, olhando tarefa por tarefa.

Reproduza:

```bash
npm run lab:start -- 1/3
```

Agora abra `data/tarefas.csv` e compare, linha por linha, com o que foi importado. A data de referência da execução é **2026-06-15**.

Duas observações sobre o ponto de partida:

- `npm run lab:test -- 1/3` está **verde**. Não existe teste nenhum cobrindo a importação.
- `npm run lab:build -- 1/3` está **verde**. O compilador está sendo satisfeito, o que não é a mesma coisa que o código estar correto.

## Passos

1. Monte a tabela de divergências: linha do CSV, o que deveria acontecer, o que aconteceu. Não avance sem isso.
2. Conte quantos defeitos **distintos** existem. Sintomas parecidos podem ter causas diferentes, e aqui têm.
3. Escreva o prompt de investigação. Inclua o CSV, a saída e o contrato do formato. Adicione as restrições necessárias para o modelo não parar no primeiro achado nem sugerir uma biblioteca nova.
4. Decida quais casos de borda a correção precisa cobrir — o CSV do laboratório não cobre todos. Anote também o que você decidiu **não** tratar, e por quê.
5. Escreva os testes primeiro. Eles precisam falhar.
6. Só então peça a correção, com as restrições explícitas.
7. Valide, incluindo `lab:start`.

## O que você deve entregar

Preencha `diagnostico-importacao.md`, que já está na sua pasta de trabalho.

## Critérios de aceite

- [ ] `npm run lab:start -- 1/3` importa **4** tarefas e reporta **1** problema, apontando a linha do arquivo.
- [ ] Nenhuma tarefa entra na base com prioridade ou recorrência fora do domínio de tipos.
- [ ] Nenhuma conversão de texto para `TaskPriority` ou `RecurrencePattern` usa `as`.
- [ ] Exportar e importar de volta preserva título e tags, inclusive quando o título tem vírgula e aspas.
- [ ] No relatório, a soma da distribuição por prioridade fecha com o total.
- [ ] Existe teste para cada caso de borda que você declarou tratar.
- [ ] Nenhuma dependência nova foi adicionada.
- [ ] As assinaturas de `parseCsvLine`, `importTasksFromCsv` e `exportTasksToCsv` não mudaram.
- [ ] `diagnostico-importacao.md` justifica o que ficou de fora.

## Validação

```bash
npm run lab:check -- 1/3
```

## Se travar

<details>
<summary>Só encontrei um problema</summary>

Confira a linha 4 do CSV com atenção. Depois olhe o resumo: quantas tarefas o arquivo tem e quantas foram importadas? Um arquivo com uma linha inválida deveria importar menos linhas do que tem, não todas.

</details>

<details>
<summary>O Copilot sugeriu instalar uma biblioteca de CSV</summary>

Em um projeto real, essa pode ser a resposta certa. Aqui não é: as regras do repositório proíbem dependência nova sem justificativa, e o objetivo do exercício é entender o defeito. Coloque isso como restrição no prompt. Vale reparar que o modelo não tinha como saber disso se você não deu essa regra como contexto — ou não abriu a pasta de trabalho, onde essa regra está escrita.

</details>

<details>
<summary>O compilador aceita, então por que está errado?</summary>

Procure por `as` no arquivo de importação. `as TaskPriority` afirma ao compilador que o texto é uma prioridade válida, sem verificar nada em tempo de execução. Dado que vem de arquivo é dado desconhecido: ele precisa ser validado, não afirmado. Existem validadores prontos em `src/types.ts`.

</details>

<details>
<summary>Corrigi as aspas mas a linha malformada continua entrando</summary>

São defeitos independentes. Um parser correto de campo entre aspas não conserta a falta de verificação da quantidade de colunas. Trate os dois.

</details>

<details>
<summary>Não sei quais casos de borda listar</summary>

Vá pelo formato, não pelo arquivo: campo entre aspas com vírgula, aspas dentro de aspas, campo vazio no meio da linha, coluna final vazia, linha em branco, cabeçalho diferente, valor fora do domínio. Para cada um, decida o comportamento e escreva o teste.

</details>

## Conferir com a referência

```bash
npm run lab:diff -- 1/3
```

A referência trata quebra de linha dentro de campo entre aspas como limitação conhecida e documentada, não como esquecimento. Compare com a sua decisão.

## Se sobrar tempo

Peça ao Copilot para gerar um CSV de teste que quebre a sua implementação. Se ele conseguir, você tem um caso de borda novo. Se não conseguir depois de três tentativas, peça para ele explicar por que a implementação resiste.
