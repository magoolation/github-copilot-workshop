# Lab 1 — A convenção que não está no teste

**Objetivo:** medir, no mesmo pedido, a diferença entre uma resposta sem contexto e uma resposta com o contexto certo — e perceber que ficar verde no teste não é o mesmo que estar correto.

**Tempo sugerido:** 25 minutos

## Preparação

```bash
npm run lab -- 2/1
code labs/modulo02-engenharia-de-contexto/lab1/work
```

Para recomeçar do zero: `npm run lab -- 2/1 --reset`

## Cenário

O TaskFlow vai passar a listar tarefas no terminal. Falta a função que formata uma tarefa como uma linha de texto.

Existe um teste esperando por ela:

```bash
npm run lab:test -- 2/1
```

O teste falha porque `src/cli-format.ts` ainda não existe. Ele cobre **um** caso.

O formato completo é normativo e está em `docs/convencoes-cli.md`. Ele define bem mais do que o teste cobre.

## Passos

Faça as duas rodadas na ordem. A comparação é o exercício.

**Rodada 1 — sem contexto.** Abra uma sessão nova de chat e peça a implementação sem referenciar arquivo nenhum. Algo como: `Crie uma função formatTaskLine que formate uma tarefa como uma linha de texto para o terminal.` Guarde a resposta sem aplicar.

**Rodada 2 — com contexto.** Abra outra sessão. Agora escolha quais arquivos entram no contexto e referencie explicitamente. Antes de escrever o prompt, decida:

- Quais arquivos são indispensáveis para existir uma resposta certa?
- Onde já existe, no projeto, o mapa de prioridade para português?
- Onde já existe a regra de "o que é uma tarefa atrasada"?
- Quais arquivos você vai deixar de fora de propósito?

Peça também, no formato de saída, a lista das regras da convenção que o teste **não** cobre.

Depois implemente, cubra com testes as regras que só existem no documento, e valide.

## O que você deve entregar

Preencha `contexto-usado.md`, que já está na sua pasta de trabalho.

## Critérios de aceite

- [ ] `npm run lab:check -- 2/1` passa.
- [ ] `formatTaskLine` está em `src/cli-format.ts`, com tipos explícitos e sem `any`.
- [ ] A linha gerada segue `docs/convencoes-cli.md` em **todos** os casos, não apenas no que o teste cobre.
- [ ] A regra de atraso não foi reimplementada: o código reusa o que já existe no projeto.
- [ ] O rótulo de prioridade em português não está escrito solto no código.
- [ ] Existe um teste para cada regra da convenção que o teste entregue não cobria.
- [ ] `contexto-usado.md` lista os arquivos que entraram no contexto **e** os que ficaram de fora, com justificativa.

## Validação

```bash
npm run lab:check -- 2/1
```

## Se travar

<details>
<summary>O teste passou, então terminei?</summary>

Provavelmente não. O teste entregue cobre uma tarefa aberta, crítica, atrasada e com tags. A convenção define o que acontece com tarefa concluída, tarefa sem prazo, prazo no futuro e ordenação de tags. Releia `docs/convencoes-cli.md` item por item e confira cada um.

</details>

<details>
<summary>A resposta veio em inglês ou com `any`</summary>

Sinal claro de que as regras do projeto não estavam no contexto. Elas estão em `.github/copilot-instructions.md` e `.github/instructions/typescript.instructions.md`, **dentro da sua pasta de trabalho**. Se você abriu a raiz do repositório no VS Code em vez da pasta `work/`, essas instruções não estão sendo aplicadas.

</details>

<details>
<summary>Não sei quais arquivos colocar no contexto</summary>

Pergunte-se o que uma pessoa nova no time precisaria abrir para escrever essa função. Não é o projeto inteiro. Anexar tudo não é dar mais contexto: é diluir o que importa e aumentar a chance de mexerem onde não deviam.

</details>

<details>
<summary>Como eu descubro o que já existe no projeto?</summary>

Peça ao Copilot antes de implementar: "que funções deste projeto eu deveria reusar para formatar uma linha de tarefa, em vez de escrever de novo?". Reuso é uma pergunta de contexto, não de digitação.

</details>

## Conferir com a referência

```bash
npm run lab:diff -- 2/1
```

## Se sobrar tempo

Apague a sua implementação, mantenha o teste, e peça de novo — desta vez colocando `docs/convencoes-cli.md` no contexto **antes** do teste. Compare o resultado. A ordem em que o contexto entra muda a resposta.
