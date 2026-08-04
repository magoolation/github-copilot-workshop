# Lab 2 — Criar os artefatos que geram os testes que faltam

**Objetivo:** transformar um pedido que se repete em um artefato versionado, e descobrir por que um gerador de testes sem direcionamento não encontra o bug que importa.

**Tempo sugerido:** 40 minutos

## Preparação

```bash
npm run lab -- 4/2
code labs/modulo04-customizacao/lab2/work
```

Para recomeçar do zero: `npm run lab -- 4/2 --reset`

## Cenário

`src/store.ts` é o repositório de tarefas do TaskFlow. Ele mantém um índice por etiqueta para que a busca não precise varrer tudo.

Ele está **sem nenhum teste** nesta pasta.

```bash
npm run lab:test  -- 4/2
npm run lab:start -- 4/2
```

Os testes estão verdes, porque não existem. Olhe a última seção da saída da aplicação: uma tarefa foi reetiquetada de `inventario` para `patrimonio`. Confira se os números fazem sentido.

## Passos

1. Antes de gerar teste, escreva o contrato da classe: o que cada método promete e quais invariantes precisam continuar valendo depois de qualquer operação. Leia o comentário do topo de `src/store.ts` — ele declara a invariante principal.
2. **Rodada 1.** Gere testes com o prompt file genérico que já existe (`gerar-testes.prompt.md`). Rode. Anote quantos testes saíram e se algum ficou vermelho.
3. Compare o que os testes cobrem com o contrato que você escreveu. O que ficou de fora?
4. Crie `.github/prompts/gerar-testes-store.prompt.md`, um prompt file específico que force a cobertura do que faltou.
5. **Rodada 2.** Gere de novo com o seu prompt file. Compare.
6. Se aparecer teste vermelho, decida: é erro no teste ou bug no código? Confirme com a saída da aplicação.
7. Corrija a causa raiz e valide.

## O que você deve entregar

- `geracao-de-testes.md` preenchido.
- `.github/prompts/gerar-testes-store.prompt.md` criado por você.
- A suíte de testes de `src/store.ts`.

## Critérios de aceite

- [ ] `npm run lab:check -- 4/2` passa.
- [ ] `npm run lab:start -- 4/2` mostra `"inventario": 0` e `"patrimonio": 1`.
- [ ] A suíte cobre, no mínimo: trocar tags, remover tarefa, duas tarefas na mesma tag, catálogo de tags após remoção, e atualizar sem informar tags.
- [ ] Existe pelo menos um teste que falharia se a invariante do índice voltasse a quebrar.
- [ ] Nenhum teste acessa membro privado da classe.
- [ ] O prompt file exige listar invariantes **antes** de gerar teste, e exige testar sequências de operações.
- [ ] `geracao-de-testes.md` compara a rodada 1 com a rodada 2 e explica o que faltou na primeira.

## Validação

```bash
npm run lab:check -- 4/2
```

## Se travar

<details>
<summary>Os testes gerados passaram todos. Terminei?</summary>

Compare com o contrato que você escreveu. Um gerador sem direcionamento cobre método a método, porque é isso que ele vê no arquivo. O bug deste laboratório só aparece na **sequência**: criar, depois trocar as etiquetas, depois buscar. Nenhum método isolado revela.

</details>

<details>
<summary>O que é uma invariante, na prática?</summary>

Algo que precisa continuar verdadeiro depois de **qualquer** operação. Aqui: o índice por etiqueta e a lista de tarefas nunca podem discordar. Isso não pertence a nenhum método — pertence à classe. Por isso o teste que a verifica precisa chamar mais de um método em sequência.

</details>

<details>
<summary>Por que não colocar essas regras na instruction file?</summary>

Porque instruction file com `applyTo` é injetada em toda geração de arquivo daquele tipo, e você não quer as cinco sequências do `TaskStore` entrando em toda conversa sobre teste. Instruction file cuida da **forma** do teste; prompt file cuida do **conteúdo** de uma tarefa que você invoca quando precisa.

</details>

<details>
<summary>Achei o teste vermelho mas não sei se o bug é meu</summary>

Confirme sem teste nenhum: `npm run lab:start -- 4/2` mostra o mesmo comportamento. Se a aplicação reproduz, o bug é do código.

</details>

<details>
<summary>Corrigi o `update` e agora outro teste quebrou</summary>

Cheque a ordem: desindexar precisa usar as tags **antigas**, antes de gravar; indexar usa as **novas**, depois de gravar. Desindexar com as tags novas deixa a antiga órfã — que é o bug original com outra roupa.

</details>

## Conferir com a referência

```bash
npm run lab:diff -- 4/2
```

## Se sobrar tempo

Aplique o seu prompt file em `src/query.ts`. Ele foi escrito para o `TaskStore`, mas a ideia — listar invariantes antes, testar sequências — é geral. O que precisaria mudar para ele virar um artefato de time em vez de um artefato de classe?
