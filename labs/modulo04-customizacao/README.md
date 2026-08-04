# Módulo 4 — Customização

Instructions, prompt files, custom agents e skills são quatro mecanismos diferentes, e a pergunta certa nunca é "qual é o melhor". É **como cada um é acionado** e **o que cada um limita**.

Este módulo trata os artefatos de `.github/` como código: eles são versionados, revisados e — no lab 3 — verificados por um lint que roda como teste.

## Laboratórios

| Lab | Foco | Tempo |
| --- | --- | --- |
| [lab1](lab1/README.md) | A mesma revisão por prompt file, custom agent e skill. Descobrir o que cada um enxerga e, principalmente, o que cada um deixa passar em silêncio. | 30 min |
| [lab2](lab2/README.md) | Criar o prompt file que gera os testes que faltam, e entender por que um gerador sem direcionamento nunca acha o bug de invariante. | 40 min |
| [lab3](lab3/README.md) | Consertar uma skill que nunca é acionada e criar um agente cujo limite é estrutural, não uma instrução contornável. | 45 min |

Faça na ordem. Cada laboratório é independente e tem a sua própria cópia da aplicação, com o seu próprio `.github/`.

## O que fica de aprendizado

- Customização mal escrita não dá erro. Ela é ignorada em silêncio — e silêncio parece funcionamento normal.
- A `description` de uma skill é o gatilho, não a documentação. Escreva com as palavras de quem pede.
- Skill que aciona em tudo é tão inútil quanto skill que nunca aciona. Escopo estreito é uma qualidade.
- Escolher a customização errada não produz aviso: produz ausência de achado, que se confunde com aprovação.
- `tools` de um custom agent é a única parte que não depende de o modelo cooperar. Instrução no corpo é pedido; ausência de ferramenta é impossibilidade.
- Instruction file cuida da **forma**; prompt file cuida do **conteúdo** de uma tarefa invocável. Misturar faz a instruction file crescer e ser injetada onde não deveria.
- Prompt file acumula aprendizado entre rodadas. É essa a diferença entre ele e um prompt bom digitado no chat.
- Ferramenta automática verde não é sinal de mudança boa: é sinal de que aquelas perguntas específicas foram respondidas.

## Preparação

```bash
npm run lab -- 4/1
```
