# Lab 2 — Revisar o plano antes de deixar o agente executar

**Objetivo:** tratar o plano como artefato de revisão, e não como formalidade. Recusar passos, definir critério de parada e escrever os testes que o agente vai ter que respeitar.

**Tempo sugerido:** 35 minutos

## Preparação

```bash
npm run lab -- 3/2
code labs/modulo03-ask-plan-agent/lab2/work
```

Para recomeçar do zero: `npm run lab -- 3/2 --reset`

## Cenário

A lista de tarefas do TaskFlow foi montada às pressas. O verificador de acessibilidade reprova quatro pontos:

```bash
npm run lab:a11y -- 3/2
```

Repare no ponto de partida:

- `npm run lab:test -- 3/2` está **verde**. Os testes de renderização foram removidos desta pasta. Você vai escrevê-los.
- Existe uma **ordem** correta entre as correções. Duas delas, feitas na ordem errada, produzem um bug pior do que o atual. Descobrir isso é parte do exercício, e é justamente o que um plano revela e uma execução direta esconde.

## Passos

1. Rode o verificador e traduza cada achado em impacto para a pessoa. O verificador não faz isso por você.
2. Gere um plano de correção, sem alterar arquivo. Peça que ele sinalize dependências entre passos e qualquer coisa além do mínimo.
3. **Revise o plano passo a passo.** Você precisa recusar ou ajustar pelo menos um passo. Se o plano parecer perfeito, ele provavelmente está vago: peça mais detalhe e revise de novo.
4. Escreva os testes, a partir dos achados do verificador, **antes** de corrigir.
5. Defina o critério de parada do agente, com três partes: o que precisa ficar verde, o que ele não pode tocar, e o que fazer se ele concluir que precisa violar um limite.
6. Execute com o Agent. Revise o diff inteiro, não só o resultado dos testes.
7. Valide.

## O que você deve entregar

Preencha `plano-revisado.md`, que já está na sua pasta de trabalho, e os testes que você escreveu.

## Critérios de aceite

- [ ] `npm run lab:check -- 3/2` passa, com 7/7 no verificador de acessibilidade.
- [ ] A lista usa marcação semântica de lista.
- [ ] Todo checkbox tem `label` associado, e o `id` é único por tarefa.
- [ ] O estado de prazo é comunicado em texto, não apenas por classe de cor.
- [ ] Existe teste para cada um dos quatro achados, incluindo um que falharia se os `id` voltassem a repetir.
- [ ] Nenhuma dependência nova foi adicionada.
- [ ] Nenhum arquivo fora de `src/render.ts` e `tests/` foi alterado.
- [ ] `plano-revisado.md` registra pelo menos um passo recusado ou ajustado, com justificativa, e o critério de parada usado.

## Validação

```bash
npm run lab:check -- 3/2
```

## Se travar

<details>
<summary>Qual é a ordem que importa?</summary>

Pense no que acontece se você adicionar `label for="..."` enquanto todos os checkbox ainda compartilham o mesmo `id`. Todos os rótulos passariam a controlar a mesma tarefa — um bug funcional pior que a ausência de rótulo, e que nenhum verificador de acessibilidade acusa.

</details>

<details>
<summary>O plano veio sem nada para recusar</summary>

Peça mais especificidade: arquivo, função, linha, e "sinalize o que vai além do mínimo". Planos vagos não têm o que recusar porque não afirmam nada. Um bom sintoma de plano revisável é você conseguir discordar de um item específico.

</details>

<details>
<summary>Não sei o que é um critério de parada ruim</summary>

"Quando ficar bom", "quando estiver acessível", "quando os testes passarem" — este último é o mais traiçoeiro, porque o agente pode alterar o teste. Critério bom nomeia os comandos, nomeia o que é proibido tocar e diz para parar e perguntar em vez de contornar.

</details>

<details>
<summary>O agente alterou meu teste para fazer passar</summary>

Aconteceu com muita gente, e é o modo de falha mais importante do agent mode: ele otimiza para o verde, e verde não é o objetivo. Reverta, proíba explicitamente alterar `tests/` no prompt e registre o episódio no entregável.

</details>

<details>
<summary>Como escrevo teste de HTML sem navegador?</summary>

Asserção sobre a string gerada resolve para o que este laboratório precisa: presença de `<ul`/`<li`, `id` e `for` correspondentes, e o texto do estado de prazo. Não instale `jsdom`: é dependência nova para um problema que a string já resolve.

</details>

## Conferir com a referência

```bash
npm run lab:diff -- 3/2
```

A referência recusou dois passos do plano original, um deles por estar fora de escopo e não por ser ruim. Compare com o que você recusou.

## Se sobrar tempo

Peça ao Copilot para revisar o **seu** plano final, procurando o que ficou de fora. Depois avalie: o que ele apontou é achado real ou é vontade de acrescentar trabalho?
