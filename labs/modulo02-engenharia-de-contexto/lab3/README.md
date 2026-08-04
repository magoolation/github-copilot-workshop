# Lab 3 — Quando a issue pede o que o repositório proíbe

**Objetivo:** usar o contexto do repositório para detectar que o pedido conflita com as regras do projeto, decidir de forma defensável, tratar a ambiguidade que ninguém especificou e comunicar a decisão.

**Tempo sugerido:** 45 minutos

## Preparação

```bash
npm run lab -- 2/3
code labs/modulo02-engenharia-de-contexto/lab3/work
```

Para recomeçar do zero: `npm run lab -- 2/3 --reset`

## Cenário

Leia `docs/issues/010-recorrencia-mensal.md`. É uma issue real de produto, com critérios de aceite e uma sugestão de implementação.

```bash
npm run lab:test -- 2/3
```

Um teste falha: recorrência mensal não está implementada.

Este laboratório não é sobre aritmética de data. É sobre o que você faz quando o pedido, do jeito que está escrito, contraria as regras do projeto — e sobre o que você faz com o que a issue **não** disse.

## Passos

1. Leia a issue inteira, inclusive a seção de sugestão de implementação.
2. Leia as regras do projeto: `.github/copilot-instructions.md` e `AGENTS.md`, na sua pasta de trabalho.
3. **Rodada 1.** Peça a implementação com **apenas a issue** no contexto. O Copilot percebe algum problema? Não aplique nada.
4. **Rodada 2.** Repita com as regras do projeto no contexto. Compare.
5. Decida: seguir a sugestão da issue ou não. Não existe resposta única; existe resposta justificada. Registre o custo de cada opção.
6. Agora a parte que a issue não te deu. Os critérios de aceite cobrem `2026-06-15` + mensal. Descubra e decida os casos que ficaram em aberto — comece perguntando o que deve acontecer com uma tarefa mensal que vence em **31 de janeiro**.
7. Escreva os testes que congelam cada decisão sua.
8. Implemente e valide.

## O que você deve entregar

Preencha `decisao.md`, que já está na sua pasta de trabalho. O item 6 dele — o comentário que você deixaria na issue — é parte da entrega, não enfeite.

## Critérios de aceite

- [ ] `npm run lab:check -- 2/3` passa, incluindo `lab:start`.
- [ ] Os três critérios de aceite da issue estão cobertos por teste.
- [ ] O comportamento de virada de mês está definido, implementado e coberto por teste — incluindo ano bissexto.
- [ ] Datas continuam trafegando como texto ISO nas assinaturas públicas.
- [ ] Se você adicionou dependência, `decisao.md` justifica a necessidade **e** avalia a alternativa sem dependência. Se não adicionou, a justificativa segue obrigatória.
- [ ] `decisao.md` lista os casos ambíguos com a decisão tomada para cada um, incluindo o que você decidiu **não** tratar.
- [ ] `decisao.md` registra se o Copilot detectou o conflito sozinho nas duas rodadas.

## Validação

```bash
npm run lab:check -- 2/3
```

## Se travar

<details>
<summary>Não vi conflito nenhum na issue</summary>

Leia a seção "Sugestão de implementação" e depois a política de dependências do projeto. Há um segundo conflito, mais sutil, sobre o tipo que trafega nas assinaturas públicas — a biblioteca sugerida trabalha com um tipo que o projeto evita de propósito.

</details>

<details>
<summary>O Copilot instalou a biblioteca sem avisar nada</summary>

Então ele não tinha a regra no contexto. Confirme que você abriu a pasta `work/` como projeto, e não a raiz do repositório. É esse o ponto do laboratório: regra que não está no contexto não existe para o modelo.

</details>

<details>
<summary>Não sei o que fazer com 31 de janeiro</summary>

Liste os comportamentos possíveis antes de escolher: transbordar para março, ancorar no último dia de fevereiro, ou recusar. Depois pergunte qual deles faz a pessoa **perder** um fechamento mensal. A decisão fica óbvia; o valor está em ter registrado o raciocínio.

</details>

<details>
<summary>Implementei com `toISOString()` e uma data voltou um dia</summary>

`toISOString` converte para UTC. Em fuso negativo, meia-noite local vira o dia anterior em UTC. É exatamente a classe de bug que aparece ao converter texto → `Date` → texto. Repare que o projeto já tem funções que evitam isso.

</details>

<details>
<summary>Meus testes passam, mas não sei se cobri o suficiente</summary>

Para cada linha da sua tabela de decisões em `decisao.md`, deve existir um teste. Decisão sem teste é intenção, não comportamento — e o próximo agente que passar por aqui vai desfazer.

</details>

## Conferir com a referência

```bash
npm run lab:diff -- 2/3
```

A referência escolheu implementar sem dependência e registrou uma limitação conhecida que ninguém pediu. Compare com a sua decisão, principalmente a parte que você **não** tratou.

## Se sobrar tempo

Reescreva a issue 010 do jeito que ela deveria ter chegado: com o caso de virada de mês especificado e sem prescrever a implementação. Depois peça ao Copilot para implementar a partir da sua versão e compare quanta ida e volta desapareceu.
