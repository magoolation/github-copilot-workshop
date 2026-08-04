# Lab 1 — O mesmo pedido em três níveis de autonomia

**Objetivo:** rodar o mesmo problema em Ask, Plan e Agent e perceber o que cada modo transfere para você: entendimento, decisão ou revisão.

**Tempo sugerido:** 25 minutos

## Preparação

```bash
npm run lab -- 3/1
code labs/modulo03-ask-plan-agent/lab1/work
```

Para recomeçar do zero: `npm run lab -- 3/1 --reset`

## Cenário

O TaskFlow gera o HTML da lista de tarefas. Duas verificações de acessibilidade estão falhando.

```bash
npm run lab:a11y -- 3/1
npm run lab:test -- 3/1
```

O verificador diz **o que** está errado. Ele não diz o impacto para a pessoa, nem como corrigir.

## Passos

Use o **mesmo problema** nos três modos. Não resolva três coisas: resolva uma coisa três vezes, de três formas.

1. **Ask.** Peça a explicação dos dois problemas, com o impacto concreto para quem usa leitor de tela ou não distingue cores. Diga explicitamente para não alterar arquivo.
2. **Plan.** Peça um plano de correção mínima, sem alterar arquivo. Peça, no formato de saída, que ele sinalize qualquer passo que vá além do mínimo necessário.
3. Revise o plano. Tem algum passo que você recusaria?
4. **Agent.** Execute o plano revisado, com um critério de parada explícito. Deixe claro o que ele não deve fazer.
5. Revise o diff antes de aceitar.
6. Valide.

## O que você deve entregar

Preencha `ask-plan-agent.md`, que já está na sua pasta de trabalho.

## Critérios de aceite

- [ ] `npm run lab:check -- 3/1` passa, com 7/7 no verificador de acessibilidade.
- [ ] O botão tem nome acessível de verdade — `title` não conta.
- [ ] O ícone decorativo continua com `aria-hidden`.
- [ ] O badge de prioridade tem texto visível, usando o mapa de rótulos que já existe no projeto.
- [ ] Nenhum arquivo além de `src/render.ts` foi alterado.
- [ ] `ask-plan-agent.md` registra, para cada modo, se ele alterou arquivo e o que você teve que revisar.

## Validação

```bash
npm run lab:check -- 3/1
```

## Se travar

<details>
<summary>Por que `title` não serve como nome acessível?</summary>

Pergunte isso ao Ask — é exatamente o tipo de pergunta em que ele é bom. Resumo: `title` depende de passar o mouse, não aparece para quem navega por teclado e o suporte em leitor de tela é inconsistente. Como o único conteúdo do botão é um `✓` marcado com `aria-hidden`, o botão fica sem nome nenhum.

</details>

<details>
<summary>O Plan me deu um plano vago</summary>

Peça o formato: arquivo, mudança por arquivo, teste que fica verde, comando de validação. Um plano sem arquivos citados não é revisável — e plano não revisável não serve para nada, porque ele existe justamente para você poder discordar antes de custar.

</details>

<details>
<summary>O Agent mudou mais do que eu esperava</summary>

Isso é o aprendizado do laboratório, não um erro seu. Anote no entregável o que ele fez além do combinado. Depois refaça com um critério de parada e uma lista de proibições explícitas no prompt, e compare.

</details>

<details>
<summary>Onde está o nome em português das prioridades?</summary>

Já existe no projeto. Pergunte ao Copilot: "onde neste projeto está o mapa de prioridade para português?". Escrever `'crítica'` solto no código cria a segunda fonte de verdade.

</details>

## Conferir com a referência

```bash
npm run lab:diff -- 3/1
```

## Se sobrar tempo

Refaça o exercício pulando o Plan: vá direto de Ask para Agent. Compare o diff com o da primeira rodada. A pergunta a responder é se o plano te economizou revisão — e quanta.
