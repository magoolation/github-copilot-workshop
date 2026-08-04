# Demo 3 — Contexto do repositório

**Prepara para:** módulo 2, labs 1 a 3

## Objetivo

Mostrar que instruções do repositório e referências explícitas mudam o comportamento do Copilot — e que teste verde não é a mesma coisa que resposta correta.

## Preparação

```bash
npm run demo:reset
code demos/app
```

Abra a pasta `demos/app` **como projeto**, não a raiz do repositório. É a partir da raiz do projeto aberto que as instruções de `.github/` são aplicadas. Esse detalhe vale um minuto de explicação: os alunos vão precisar dele nos labs.

## Roteiro

1. Abra `demos/app/.github/copilot-instructions.md` e `demos/app/AGENTS.md`. Mostre as regras: sem `any`, sem dependência nova, teste junto com mudança de comportamento, nada de cor como único portador de informação.
2. Em uma sessão nova, peça: `Adicione uma função que formate uma tarefa como uma linha de texto para o terminal.` Sem referenciar nada.
3. Mostre o resultado: em inglês, com `any`, formato inventado, sem teste.
4. Pergunte: de quem é a culpa? A regra existia — mas não estava no contexto daquela conversa.
5. Repita referenciando `#src/types.ts`, `#src/task.ts` e as instruções. Mostre a diferença: tipos explícitos, reuso de `PRIORITY_LABEL` e de `isOverdue`, teste junto.
6. Feche com o ponto principal: no lab, a convenção de formato está em um documento separado, e o teste entregue cobre **um** caso de seis. Ficar verde não vai bastar.

## Onde parar

Não entre em instruction files com `applyTo` aqui — isso é o lab 2 do módulo. Pare no efeito da referência explícita.

## Mensagem de fechamento

Regra que não está no contexto não existe para o modelo. Inclusive as suas regras de segurança.
