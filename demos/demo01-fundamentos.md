# Demo 1 — Fundamentos e não determinismo

**Prepara para:** módulo 1, lab 1

## Objetivo

Mostrar que a resposta de um LLM varia, que ele não conhece o projeto, e que contexto explícito é o que torna a resposta previsível.

## Preparação

```bash
npm run demo:reset
code demos/app
```

`demos/app` é uma cópia do TaskFlow gerada a partir de `app-base/`, com os defeitos usados nas demonstrações. Ela é descartável: `npm run demo:reset` devolve o estado inicial a qualquer momento.

## Roteiro

1. Abra o chat do Copilot com **nenhum** arquivo aberto.
2. Pergunte três vezes, em sessões novas: `Explique o que este projeto faz em uma frase.`
3. Compare as três respostas. Aponte o que mudou entre elas.
4. Agora referencie `#README.md` e `#src/task.ts` e repita.
5. Mostre que a resposta ficou ancorada: ela passa a citar nomes reais de funções.
6. Pergunte `Quantas tarefas existem na base de exemplo?` sem contexto e depois com `#src/index.ts`.

## Onde parar

Sem contexto, o modelo não erra por ser ruim: ele responde ao que recebeu.

## Mensagem de fechamento

O modelo não conhece o seu projeto. Tudo o que ele sabe sobre o seu código chegou ali porque alguém colocou. No lab 1 vocês vão sentir isso com um teste vermelho na tela.
