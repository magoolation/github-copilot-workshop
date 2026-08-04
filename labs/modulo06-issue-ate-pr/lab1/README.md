# Lab 1 — Da issue ao pull request, com o ciclo inteiro

**Objetivo:** percorrer o ciclo completo — issue, plano, implementação, validação, revisão, descrição de PR — em um problema pequeno o bastante para o foco ficar no processo.

**Tempo sugerido:** 30 minutos

## Preparação

```bash
npm run lab -- 6/1
code labs/modulo06-issue-ate-pr/lab1/work
```

Para recomeçar do zero: `npm run lab -- 6/1 --reset`

## Cenário

Leia `docs/issues/001-plural-no-resumo.md`. Os critérios de aceite já vieram transcritos como teste:

```bash
npm run lab:test -- 6/1
```

O problema em si é pequeno. O exercício é o ciclo.

## Passos

1. Leia a issue e confira se os critérios de aceite estão completos.
2. Gere um plano. Peça explicitamente: **quais testes existentes dependem do comportamento atual, e quais precisam mudar?**
3. Revise o plano antes de executar.
4. Implemente.
5. Valide: testes, build e lint.
6. Rode uma revisão automatizada — agente, prompt file ou skill, você escolhe.
7. Avalie cada achado. Pelo menos um vai ser discutível.
8. Escreva a descrição do PR.

## O que você deve entregar

Preencha `pr-description.md`, que já está na sua pasta de trabalho.

## Critérios de aceite

- [ ] `npm run lab:check -- 6/1` passa.
- [ ] Os três critérios de aceite da issue estão cobertos por teste.
- [ ] A assinatura de `summarizeTasks` não mudou.
- [ ] Se algum teste existente foi alterado, o PR explica **por que** — e a explicação distingue mudança de requisito de teste ajustado para passar.
- [ ] A descrição do PR tem resumo, mudanças por arquivo, validação, riscos e rollback.
- [ ] A descrição registra os achados da revisão automatizada e o que você fez com cada um.
- [ ] Pelo menos um achado foi avaliado criticamente, não apenas aceito.

## Validação

```bash
npm run lab:check -- 6/1
```

## Se travar

<details>
<summary>Implementei e um teste antigo quebrou</summary>

Esperado. O comportamento correto mudou por decisão de produto, então o teste antigo estava afirmando o comportamento antigo. Atualize a asserção — e escreva no PR por que isso não é "ajustar teste para passar". A distinção prática: existe teste **novo** provando o comportamento novo, escrito antes da implementação.

</details>

<details>
<summary>Meu plano não previu a mudança no teste</summary>

Peça de novo, com a pergunta explícita: "quais testes existentes dependem do formato atual da saída?". Descobrir isso no plano custa uma linha; descobrir depois da implementação custa uma decisão apressada no meio do fluxo.

</details>

<details>
<summary>Zero tarefas: singular ou plural?</summary>

A issue responde. Se você precisou adivinhar, releia — e repare que critério de aceite completo é o que evita essa pergunta.

</details>

<details>
<summary>O revisor automático apontou algo que não existe</summary>

Acontece, principalmente quando ele não tem o repositório inteiro no contexto. Confira antes de agir. Achado de revisor automático é hipótese, não veredito — e registrar o falso positivo no PR faz parte da entrega.

</details>

## Conferir com a referência

```bash
npm run lab:diff -- 6/1
```

## Se sobrar tempo

Reescreva a issue 001 no formato que teria evitado qualquer dúvida, e peça ao Copilot para implementar a partir dela em uma sessão nova. Compare quanta ida e volta desapareceu.
