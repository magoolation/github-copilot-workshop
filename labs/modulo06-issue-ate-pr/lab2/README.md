# Lab 2 — Uma issue com requisito ambíguo e uma armadilha

**Objetivo:** conduzir o ciclo quando a issue não responde tudo: identificar o que ficou em aberto, decidir com registro, e não cair na armadilha de implementação que o caminho feliz esconde.

**Tempo sugerido:** 45 minutos

## Preparação

```bash
npm run lab -- 6/2
code labs/modulo06-issue-ate-pr/lab2/work
```

Para recomeçar do zero: `npm run lab -- 6/2 --reset`

## Cenário

Leia `docs/issues/002-tarefa-recorrente-reaparece.md`. Ela tem contrato definido, critérios de aceite e testes:

```bash
npm run lab:test -- 6/2
```

Os testes falham porque `src/lifecycle.ts` ainda não existe.

Os critérios de aceite cobrem o caminho principal. Eles **não** cobrem o que acontece quando a tarefa recorrente está atrasada — e é isso que acontece na maioria das vezes, porque as pessoas concluem tarefa depois do prazo.

Existe também uma armadilha de implementação. Ela quebra na hora, com uma mensagem que parece problema no teste.

## Passos

1. Leia a issue e liste o que ela **não** especificou. Comece por: uma tarefa semanal que venceu há seis semanas e é concluída hoje — a próxima nasce quando?
2. Decida quais dessas perguntas você responde sozinho e quais você devolveria para quem abriu a issue. Registre a diferença.
3. Gere um plano e peça, explicitamente, a **lista de armadilhas de implementação** antes de qualquer código.
4. Implemente `src/lifecycle.ts`.
5. Escreva um teste para cada decisão que você tomou sobre o que a issue não especificou.
6. Rode uma revisão automatizada e avalie os achados. Um deles provavelmente vai ser legítimo e fora de escopo — decida o que fazer com ele.
7. Escreva a descrição do PR, com a tabela de decisões.

## O que você deve entregar

- `src/lifecycle.ts` implementado.
- Testes para os casos não especificados.
- `pr-description.md` preenchido, com a tabela de decisões.

## Critérios de aceite

- [ ] `npm run lab:check -- 6/2` passa.
- [ ] Os critérios de aceite da issue estão cobertos.
- [ ] A tarefa original permanece na base, concluída.
- [ ] A próxima ocorrência tem identidade própria e não compartilha estrutura com a original.
- [ ] O comportamento para tarefa recorrente **atrasada** está definido, implementado e coberto por teste.
- [ ] Tarefa recorrente sem prazo tem comportamento definido e testado.
- [ ] Existe um teste por decisão registrada no PR.
- [ ] O PR tem a tabela "decisões que a issue não especificou", incluindo limitações conhecidas.
- [ ] Nenhuma dependência nova.

## Validação

```bash
npm run lab:check -- 6/2
```

## Se travar

<details>
<summary>Deu erro "Tarefa já existe"</summary>

Essa é a armadilha. A próxima ocorrência é uma tarefa nova: ela precisa de identidade própria. Repare que o erro vem do repositório recusando id duplicado, e que ele parece um problema de teste quando você está no meio do fluxo.

</details>

<details>
<summary>Tarefa atrasada: a próxima sai de quando?</summary>

Liste as opções antes de escolher: a partir da data original (podendo nascer já vencida), a partir de hoje, ou avançando a cadência até passar de hoje. Depois pergunte o que acontece com um relatório "toda segunda-feira" em cada uma. A cadência é a promessa feita à pessoa; a data em que ela concluiu é acidente.

</details>

<details>
<summary>Essa decisão é minha?</summary>

Boa pergunta, e a resposta muda o PR. Decisão que altera o que a pessoa vê no produto é de quem abriu a issue. Decisão de implementação é sua. Registrar qual é qual — e dizer que você perguntou — é parte da entrega.

</details>

<details>
<summary>Meus testes passam, mas não sei se cobri o suficiente</summary>

Para cada linha da tabela de decisões do PR deve existir um teste. Decisão sem teste é intenção, não comportamento: a próxima pessoa desfaz sem perceber.

</details>

<details>
<summary>O revisor apontou algo certo mas fora do escopo</summary>

Nem todo achado legítimo pertence a este PR. A saída não é corrigir nem ignorar: é registrar e devolver para quem decide. Existe uma seção no template para isso.

</details>

## Conferir com a referência

```bash
npm run lab:diff -- 6/2
```

Compare especialmente a limitação conhecida da referência sobre séries mensais iniciadas em dia 31.

## Se sobrar tempo

Implemente a limitação conhecida que a referência deixou de fora: preservar o dia âncora da série mesmo depois de um mês curto. Avalie o custo — o que muda no modelo de dados — e decida se você aprovaria esse PR.
