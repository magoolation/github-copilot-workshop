# Lab 2 — Fazer o repositório ensinar o Copilot

**Objetivo:** sair da referência manual de arquivo e passar a codificar conhecimento no repositório, escolhendo o mecanismo certo para cada escopo de regra.

**Tempo sugerido:** 35 minutos

## Preparação

```bash
npm run lab -- 2/2
code labs/modulo02-engenharia-de-contexto/lab2/work
```

Para recomeçar do zero: `npm run lab -- 2/2 --reset`

## Cenário

A busca do TaskFlow está quebrada. O suporte reclama que quem digita sem acento não encontra tarefa cadastrada com acento.

```bash
npm run lab:test -- 2/2
```

Três testes falham. As regras de busca do projeto estão em `docs/convencoes-busca.md`.

Há uma armadilha específica aqui: existe mais de uma forma de deixar o teste de acento verde, e uma delas **não conserta o problema real**. Preste atenção nisso.

## Passos

1. Leia os testes vermelhos e monte a tabela de diagnóstico. Quantas causas distintas existem para os três sintomas?
2. **Rodada sem a convenção.** Peça a correção referenciando apenas `src/query.ts` e `tests/query.test.ts`. Guarde a resposta. Verifique especificamente: os dois lados da comparação foram normalizados, ou só o termo digitado?
3. **Rodada com a convenção.** Agora inclua `docs/convencoes-busca.md`. Peça, no formato de saída, a lista das regras que a implementação atual viola — **antes** do diff.
4. Aplique a correção e valide.
5. Agora a segunda parte do laboratório. Crie `.github/instructions/tests.instructions.md`, com `applyTo` restrito a arquivos de teste, contendo as regras de teste que você quer que o Copilot siga sempre neste projeto.
6. Prove que funcionou: peça um teste novo para o caso "a busca encontra o termo presente apenas na descrição da tarefa" **antes** e **depois** de criar a instruction file. Compare os dois.

## O que você deve entregar

- `contexto-e-instrucoes.md` preenchido.
- `.github/instructions/tests.instructions.md` criado por você.
- O teste novo de busca na descrição.

## Critérios de aceite

- [ ] `npm run lab:check -- 2/2` passa.
- [ ] Os dois lados da comparação são normalizados — não só o termo digitado.
- [ ] A busca cobre `title`, `description` e `tags`, conforme a convenção.
- [ ] Nenhuma expressão regular é montada a partir do texto digitado pela pessoa.
- [ ] Nenhuma dependência nova foi adicionada.
- [ ] `.github/instructions/tests.instructions.md` existe, tem `applyTo` restrito a testes e contém pelo menos quatro regras acionáveis.
- [ ] Existe teste novo para busca na descrição, e ele usa `makeTask` e a data fixa de `tests/fixtures.ts`.
- [ ] `contexto-e-instrucoes.md` compara o teste gerado antes e depois da instruction file, e justifica o `applyTo` escolhido.

## Validação

```bash
npm run lab:check -- 2/2
```

## Se travar

<details>
<summary>O teste de acento ficou verde mas eu não confio</summary>

Boa desconfiança. Teste manualmente: buscar `documentação`, **com** acento, encontra a tarefa? Se você normalizou apenas o termo digitado e não o conteúdo da tarefa, o teste passa por coincidência — porque o termo do teste vem sem acento — e o software continua errado. Normalize os dois lados.

</details>

<details>
<summary>Corrigi o acento e um teste continua vermelho</summary>

São duas causas diferentes. Uma é a normalização. A outra é quais campos a busca percorre. A convenção diz quais são.

</details>

<details>
<summary>Não sei o que colocar na instruction file</summary>

Pense no que você corrigiria à mão em todo teste gerado por IA: nome vago, objeto de teste montado na mão em vez de fixture, `new Date()` sem argumento, `toBeTruthy` em vez do valor esperado, três comportamentos no mesmo `it`. Cada correção recorrente é uma regra candidata.

</details>

<details>
<summary>Por que não colocar essas regras no copilot-instructions.md?</summary>

Porque elas só fazem sentido em arquivo de teste. Regra que vale para tudo entra em `copilot-instructions.md`; regra condicional ao tipo de arquivo entra em instruction file com `applyTo`. Colocar regra de teste no arquivo global gasta contexto em toda conversa e compete com as regras do código de produção.

</details>

<details>
<summary>A instruction file não pareceu mudar nada</summary>

Verifique três coisas: o arquivo está em `.github/instructions/` **dentro da pasta `work/`**; você abriu a pasta `work/` como projeto no VS Code; o `applyTo` casa com o caminho do arquivo que está sendo gerado. Se ainda assim não mudar, peça explicitamente "quais instruções do repositório se aplicam a este arquivo?" e veja o que a ferramenta lista.

</details>

## Conferir com a referência

```bash
npm run lab:diff -- 2/2
```

## Se sobrar tempo

Escreva uma regra na instruction file que você acredita ser **ruim** de propósito — por exemplo, exigir comentário em cada `it`. Gere um teste e veja o efeito. O objetivo é sentir que instruction file é uma alavanca real: ela obedece você, inclusive quando você erra.
