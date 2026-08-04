# Demo 5 — Prompt file, custom agent e skill

**Prepara para:** módulo 4, labs 1 a 3

## Objetivo

Mostrar três formas de reutilizar conhecimento, a diferença entre elas — e que escolher a errada não dá erro, dá silêncio.

## Preparação

```bash
npm run demo:reset
code demos/app
```

Os artefatos estão em `demos/app/.github/`: dois prompt files, dois custom agents e duas skills.

## Roteiro

1. Abra os três tipos de arquivo lado a lado e aponte a diferença estrutural:
   - `prompts/revisar-pr.prompt.md`: uma tarefa, invocada por você.
   - `agents/code-reviewer.agent.md`: identidade **e** campo `tools`.
   - `skills/auditoria-acessibilidade/SKILL.md`: `description` que decide o acionamento automático.
2. Peça a mesma revisão com cada abordagem, sobre o estado atual de `src/render.ts`.
3. Na skill, **não** cite o nome dela. Peça "revise a acessibilidade deste arquivo" e mostre que ela é acionada sozinha.
4. Mostre a `description` da skill e explique: é ela que decide o acionamento. Se ela não casa com o pedido, a skill é ignorada em silêncio.
5. Aponte o campo `tools` do agente: essa é a única parte que não depende de o modelo cooperar. Instrução no corpo é pedido; ausência de ferramenta é impossibilidade.
6. Se houver tempo, edite a `description` da skill para algo vago como `"Ajuda com acessibilidade."`, repita o pedido e mostre que ela deixa de ser acionada. É a demo mais convincente do módulo, e é o ponto de partida do lab 3.

## Onde parar

Não crie skill nova aqui: é o lab 3.

## Mensagem de fechamento

Customização mal escrita não dá erro. Ela é ignorada, e o silêncio parece funcionamento normal.
