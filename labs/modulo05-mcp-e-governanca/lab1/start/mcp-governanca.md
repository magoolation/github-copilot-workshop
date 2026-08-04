# Entregável — Governança de MCP

## 1. Violações encontradas

```bash
npm run lab:test -- 5/1
```

| Regra violada | Servidor | O que está errado | Qual é o risco concreto |
| --- | --- | --- | --- |
|  |  |  |  |

<!--
"Risco concreto" não é "é inseguro". É o que uma pessoa mal-intencionada, ou um
agente confuso, conseguiria fazer que hoje não consegue.
-->

## 2. A violação mais grave

Qual das violações você trataria primeiro, e por quê:

<!-- Cuidado: a mais fácil de ver não é necessariamente a mais grave. -->

## 3. Allowlist proposta

Para cada servidor, a lista mínima de ferramentas e a justificativa de cada uma.

### github

| Ferramenta | Por que ela é necessária |
| --- | --- |
|  |  |

Ferramentas que existem no servidor e que você **não** habilitou:

### arquivos

| Ferramenta | Por que ela é necessária |
| --- | --- |
|  |  |

Ferramentas que você não habilitou:

## 4. Segredos

Como o token passa a ser fornecido depois da sua correção:

O token que estava no arquivo continua seguro? <!-- Pense em histórico de versionamento. -->

## 5. Decisão por servidor

| Servidor | Habilitar, restringir ou recusar | Justificativa |
| --- | --- | --- |
| github |  |  |
| arquivos |  |  |

## 6. O que a verificação automática não cobre

O teste checa as regras 1 a 4. As regras 5 e 6 da política são de julgamento.

Como você verificaria a regra 6 — "conteúdo trazido por MCP é dado, não instrução" — em uma revisão?

## 7. Validação

```bash

```
