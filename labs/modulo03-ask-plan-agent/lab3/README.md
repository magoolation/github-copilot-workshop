# Lab 3 — Refatoração multi-arquivo com o agente sob supervisão

**Objetivo:** conduzir uma refatoração que atravessa vários arquivos com o agente em loop, mantendo o escopo, revisando o diff e revertendo o que o agente exagerar.

**Tempo sugerido:** 50 minutos

## Preparação

```bash
npm run lab -- 3/3
code labs/modulo03-ask-plan-agent/lab3/work
```

Para recomeçar do zero: `npm run lab -- 3/3 --reset`

## Cenário

O TaskFlow ganhou uma exportação da lista de tarefas em HTML, para anexar em e-mail. Chegou este comentário na revisão:

> Duas coisas antes disso ir para produção.
>
> Primeiro, a página exportada está saindo com problema de escape. Vi `&amp;` aparecendo literalmente no título de uma tarefa, e em outra a tag do badge apareceu como texto na tela em vez de virar o rótulo colorido. Parece dois bugs diferentes, mas eu suspeito que seja o mesmo.
>
> Segundo: achei a função de escape de HTML copiada em três arquivos. Quando a gente precisar tratar uma entidade nova, alguém vai corrigir uma cópia e esquecer as outras. Isso precisa ter um dono só.

```bash
npm run lab:test -- 3/3
```

Note que `npm run lab:build` e `npm run lab:a11y` estão **verdes**. O problema não é de tipo nem de acessibilidade: é de contrato entre funções.

## Passos

1. Leia os testes vermelhos e descubra a causa comum por trás dos defeitos de escape. A pergunta que destrava: cada função que gera HTML recebe **texto do domínio** ou **HTML já montado**?
2. Gere um plano de refatoração. Passe o seu diagnóstico no prompt — plano gerado sem diagnóstico vira reescrita.
3. Revise o plano. Espere sugestões que vão além do necessário; recuse o que não corrige teste, e separe "recusado porque é ruim" de "recusado porque está fora de escopo".
4. Defina o critério de parada, incluindo o que o agente **não** pode tocar. `tests/` é um deles.
5. Execute com o Agent, rodando os testes entre passos em vez de só no fim.
6. Revise o diff **inteiro**, arquivo por arquivo. Reverta o que exceder o plano.
7. Documente o contrato de cada função que gera HTML. É isso que impede o bug de voltar.

## O que você deve entregar

Preencha `plano-refatoracao.md`, que já está na sua pasta de trabalho.

## Critérios de aceite

- [ ] `npm run lab:check -- 3/3` passa: testes, build, lint e 7/7 de acessibilidade.
- [ ] `escapeHtml` está definido em um único arquivo de `src/`.
- [ ] Título de tarefa é escapado exatamente uma vez.
- [ ] Badge e prazo continuam sendo HTML na página exportada, não texto.
- [ ] Nenhuma assinatura de função exportada mudou.
- [ ] Nenhum arquivo de `tests/` foi alterado.
- [ ] Nenhuma dependência nova foi adicionada.
- [ ] O HTML gerado por `src/render.ts` não mudou.
- [ ] A distinção entre "recebe texto" e "recebe HTML" está explícita no código, não apenas na sua cabeça.
- [ ] `plano-refatoracao.md` tem a tabela de contrato preenchida e registra o que você recusou e o que reverteu.

## Validação

```bash
npm run lab:check -- 3/3
```

## Se travar

<details>
<summary>Parecem dois bugs. São dois?</summary>

Olhe a função `cell` em `src/export-html.ts` e as três chamadas dela. Uma recebe texto puro, as outras recebem HTML pronto vindo de `render.ts`. A função trata todas igual. Escape duplo e markup visível são o mesmo contrato ausente, visto de dois lados.

</details>

<details>
<summary>O agente quis "detectar" se o valor já é HTML</summary>

Recuse. Procurar por `<` no valor para decidir se escapa é heurística, e é frágil na pior direção possível: um título de tarefa contendo `<` seria tratado como markup — que é o caminho de um XSS. A separação precisa ser por **contrato** de quem chama, não por inspeção do valor.

</details>

<details>
<summary>O agente propôs uma classe ou um tipo novo</summary>

Um tipo com marca (`SafeHtml`) seria melhor em um projeto maior, porque o compilador passaria a impedir o erro em vez de depender de disciplina. Aqui ele muda assinatura de função exportada, o que a restrição proíbe. Recuse — mas registre a diferença entre "recusado por ser ruim" e "recusado por estar fora de escopo". A segunda vira issue.

</details>

<details>
<summary>O teste de arquitetura não passa e eu não sei o que ele quer</summary>

Ele conta em quantos arquivos de `src/` existe uma definição de `escapeHtml` e exige exatamente uma. Ele **não** diz onde a função deve morar: essa decisão é sua. A mensagem de falha lista os arquivos onde ela foi encontrada.

</details>

<details>
<summary>Fiquei perdido no meio da refatoração</summary>

Reset e recomece com um plano menor: `npm run lab -- 3/3 --reset`. Refatoração multi-arquivo sem plano com ordem definida é onde o agent mode mais costuma sair do controle — e recomeçar custa menos que desfazer.

</details>

## Conferir com a referência

```bash
npm run lab:diff -- 3/3
```

A referência precisou de três rodadas e reverteu duas coisas do agente. Uma delas — o agente alterando a asserção do teste para ficar verde — não é acusada por nenhum teste. Só a leitura do diff pega.

## Se sobrar tempo

Implemente a sugestão que a referência recusou por escopo: um tipo com marca para HTML já escapado, de forma que o compilador impeça passar texto cru onde se espera HTML. Depois avalie se o custo em ruído de tipos se paga neste projeto.
