# Entregável — Triagem e customização

## 1. Por que a skill não é acionada

Rode o lint das customizações:

```bash
npm run lab:test -- 4/3
```

O que está errado em `.github/skills/triagem-issue/SKILL.md`:

| Problema | Por que isso impede o acionamento ou o uso |
| --- | --- |
|  |  |

Faça o teste prático **antes** de corrigir: peça no chat "faça a triagem das issues em docs/issues". A skill foi acionada? Registre o que aconteceu:

## 2. A skill corrigida

O que você mudou na `description` e por quê:

<!--
A description é o gatilho. Ela não descreve o que a skill faz para uma pessoa ler:
ela descreve QUANDO acionar, com os termos que aparecem no pedido real.
-->

O que você mudou no corpo:

Teste de acionamento depois da correção:

| Pedido que você fez | Acionou? |
| --- | --- |
| "faça a triagem das issues em docs/issues" |  |
| "o que a gente faz com a issue 022?" |  |
| "prioriza esse backlog aí" |  |
| "corrige o bug da issue 022" | <!-- deveria acionar? --> |

## 3. O agente `triador`

Ferramentas que você concedeu, e a justificativa de cada uma:

| Ferramenta | Por que ele precisa | O que quebraria sem ela |
| --- | --- | --- |
|  |  |  |

Ferramentas que você **negou** de propósito:

| Ferramenta negada | Por quê |
| --- | --- |
|  |  |

## 4. Skill ou agente: quando usar cada um

Você acabou de criar os dois para o mesmo domínio. Eles não são redundantes — explique a diferença:

## 5. Resultado da triagem

| Issue | Tipo | Reprodutibilidade | Impacto | Módulos prováveis | Encaminhamento |
| --- | --- | --- | --- | --- | --- |
| 020 |  |  |  |  |  |
| 021 |  |  |  |  |  |
| 022 |  |  |  |  |  |

Para cada issue, justificativa em uma frase e perguntas em aberto:

**020:**

**021:**

**022:**

Ordem sugerida de atendimento e o critério usado:

## 6. Uma das issues é reproduzível agora

Qual, e o que você fez para reproduzir:

<!-- Triagem sem reprodução é chute. O agente tem permissão de rodar comando por isso. -->

## 7. Validação

```bash

```
