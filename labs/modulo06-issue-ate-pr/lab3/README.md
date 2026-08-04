# Lab 3 — Chamado de produção sem causa conhecida

**Objetivo:** conduzir o ciclo inteiro a partir de um relato de cliente: reproduzir, decidir quantos problemas existem, escrever a regressão, corrigir e entregar o PR — sem que ninguém tenha apontado arquivo, causa ou quantidade de bugs.

**Tempo sugerido:** 60 minutos

## Preparação

```bash
npm run lab -- 6/3
code labs/modulo06-issue-ate-pr/lab3/work
```

Para recomeçar do zero: `npm run lab -- 6/3 --reset`

## Cenário

Leia `docs/bug-report-101.md`. É um chamado aberto, em produção, escrito por quem usa — não por quem programa.

O ponto de partida:

- `npm run lab:test -- 6/3` está **verde**. `tests/store.test.ts` e `tests/task.test.ts` não existem nesta pasta.
- `npm run lab:build` e `npm run lab:lint` estão verdes.
- Ninguém sabe onde está o problema. Nem se é um problema.

O cliente ofereceu uma hipótese: "para a gente parece o mesmo". Trate isso como hipótese, não como dado.

## Passos

1. Reproduza os dois relatos: `npm run lab:start -- 6/3`. Registre os números observados e os que você esperaria.
2. **Não corrija nada ainda.** Escreva um teste que falhe para cada relato.
3. Só com os dois testes vermelhos na mão, decida: é um problema ou dois? Justifique com evidência, não com impressão.
4. Corrija um de cada vez. Depois de corrigir o primeiro, confirme que o teste do segundo **continua vermelho** — é isso que prova independência.
5. Restaure a cobertura de regressão dos módulos que você tocou.
6. Rode uma revisão automatizada. Avalie cada achado, inclusive os que não pertencem a este PR.
7. Escreva a descrição do PR.

## O que você deve entregar

Preencha `pr-description.md`, incluindo a seção que explica se é um problema ou dois.

## Critérios de aceite

- [ ] `npm run lab:check -- 6/3` passa.
- [ ] `npm run lab:start -- 6/3` não mostra mais etiqueta sem tarefa no filtro, e o filtro por `doc` retorna zero.
- [ ] Existe teste de regressão para **cada** relato, e cada um falhava antes da correção correspondente.
- [ ] Existe teste que impede a correção ingênua do filtro — aquela que quebra caixa alta e espaços.
- [ ] Os módulos alterados voltaram a ter cobertura de regressão.
- [ ] O PR afirma explicitamente quantos problemas eram e apresenta a evidência.
- [ ] O PR registra pelo menos um achado da revisão que **não** virou código, com a justificativa.
- [ ] Nenhuma assinatura pública mudou.

## Validação

```bash
npm run lab:check -- 6/3
```

## Se travar

<details>
<summary>Corrigi um e o outro sumiu junto — é o mesmo bug?</summary>

Se isso aconteceu, ou é mesmo o mesmo bug, ou você corrigiu no lugar errado — em um ponto comum a jusante dos dois. Volte para os testes: eles falham por motivos diferentes, com valores diferentes? Reproduza cada um isoladamente.

</details>

<details>
<summary>Não consigo reproduzir o relato do filtro</summary>

O suporte não anotou o que a pessoa digitou. Ela disse que "estava procurando as tarefas de documentação". Tente o que ela provavelmente digitou, e não a etiqueta exata que existe na base.

</details>

<details>
<summary>Achei o relato A mas ele parece não afetar nada</summary>

Olhe além da busca. A busca por etiqueta funciona mesmo com o estado interno inconsistente, porque ela ignora o que não existe mais. O vazamento aparece em outro lugar — no que é oferecido para a pessoa filtrar.

</details>

<details>
<summary>Onde eu começo, sem nenhum arquivo apontado?</summary>

Pelo dado, não pelo código. Monte a tabela "o que aconteceu / o que deveria ter acontecido" para cada relato. Depois pergunte ao Copilot quantos defeitos distintos explicam aqueles números — colando a saída, não descrevendo com adjetivos.

</details>

<details>
<summary>Meu filtro corrigido parou de achar com letra maiúscula</summary>

Correção ingênua. O filtro é exato **e** insensível a caixa e a espaços nas pontas. Escreva o teste desse caso antes de corrigir.

</details>

## Conferir com a referência

```bash
npm run lab:diff -- 6/3
```

A referência tem um achado de revisão que virou issue em vez de código. Compare com o que você fez com os seus.

## Se sobrar tempo

Escreva o teste de invariante que teria pego o relato A antes de chegar em produção: uma verificação de que o índice interno e a lista de tarefas nunca discordam, exercitada por uma sequência de operações. Depois pergunte-se por que ele não existia.
