# Entregável — Comparativo de customizações

## 1. A mudança sob revisão

Alguém já "corrigiu" a acessibilidade de `src/render.ts` e mandou para revisão.

```bash
npm run lab:a11y -- 4/1
npm run lab:test -- 4/1
```

O que o verificador de acessibilidade diz:

```text

```

O que os testes dizem:

```text

```

Sua conclusão sobre o estado da mudança, antes de usar qualquer customização:

<!-- Ferramenta automática verde significa que a mudança está boa? -->

## 2. Rodada A — prompt file

Como você acionou: <!-- ex.: /revisar-pr -->

O que ele encontrou:

O que ele deixou passar:

## 3. Rodada B — custom agent

Como você acionou:

O que ele encontrou:

O que ele deixou passar:

Ele rodou comandos? Quais? Ele tinha permissão para isso?

## 4. Rodada C — skill

Como você acionou:

Ela foi acionada automaticamente ou você precisou pedir pelo nome?

O que ela encontrou:

O que ela deixou passar:

## 5. Comparativo

| | Prompt file | Custom agent | Skill |
| --- | --- | --- | --- |
| Como é acionado |  |  |  |
| Escopo do que ele olha |  |  |  |
| Controle de ferramentas |  |  |  |
| Encontrou o problema real? |  |  |  |
| Quando você usaria |  |  |  |

## 6. Qual delas encontrou o problema mais grave?

<!--
Existe um problema de segurança na mudança sob revisão. Qual das três abordagens
o encontrou? Por que as outras não?
-->

## 7. Uma melhoria que você faria nos artefatos deste repositório

<!--
Escolha um arquivo de .github/ e proponha uma mudança concreta, explicando o que
ela passaria a pegar que hoje passa batido. Aplique a mudança e mostre o efeito.
-->

Arquivo:

Mudança:

Efeito observado:

## 8. Correção e validação

```bash

```
