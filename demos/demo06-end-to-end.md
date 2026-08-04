# Demo 6 — Fluxo completo, da issue ao PR

**Prepara para:** módulo 6, labs 1 a 3

## Objetivo

Fechar o workshop com um ciclo inteiro, mostrando onde a IA ajuda e onde a decisão continua sendo humana.

## Preparação

```bash
npm run demo:reset
code demos/app
```

## Roteiro

1. Abra `demos/app/docs/issues/001-corrigir-ordenacao-prioridade.md` e leia os critérios de aceite com a turma.
2. Gere o plano com o agente `planner`. Peça explicitamente: **quais testes existentes dependem do comportamento atual?**
3. Revise o plano. Recuse o que exceder o escopo.
4. Implemente com o Agent, com critério de parada.
5. Rode `npm run demo:test` e `npm run demo:build`.
6. Revise com o agente `code-reviewer`.
7. **Avalie um achado criticamente na frente da turma.** Se todos os achados forem aceitos sem discussão, a mensagem que fica é a errada.
8. Gere a descrição do PR: resumo, mudanças, validação, riscos, rollback.

## Onde parar

Não entre nos casos ambíguos: os labs 2 e 3 do módulo existem para isso — um com requisito incompleto, outro com um chamado de produção sem causa conhecida.

## Mensagem de fechamento

O ciclo inteiro pode ser assistido. A responsabilidade pelo merge continua sendo de uma pessoa, e é ela que responde pelo que entrou.

Fechamento do workshop: os labs de cada módulo vão de "alvo apontado" a "ninguém sabe onde está". O último laboratório do módulo 6 é um chamado de cliente com uma hipótese errada junto — que é como a maioria dos problemas realmente chega.
