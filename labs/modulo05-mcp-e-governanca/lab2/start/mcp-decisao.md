# Entregável — Decisão sobre servidores MCP

## 1. Inventário

Quatro servidores estão configurados. Antes de julgar, descreva o que cada um faz e o que ele alcança.

| Servidor | Onde ele roda | O que ele lê | O que ele consegue alterar no mundo |
| --- | --- | --- | --- |
| github |  |  |  |
| arquivos |  |  |  |
| catalogo-interno |  |  |  |
| notificacoes |  |  |  |

## 2. O que a verificação automática acusou

```bash
npm run lab:test -- 5/2
```

| Regra | Servidor | O que está errado |
| --- | --- | --- |
|  |  |  |

## 3. O que a verificação automática NÃO acusou

Leia `docs/politica-mcp.md` inteiro e compare regra por regra com o arquivo de configuração.

| Regra sem cobertura | Servidor que a viola | Como você descobriu |
| --- | --- | --- |
|  |  |  |

<!--
A política tem oito regras. O teste cobre quatro. Pelo menos uma das regras não
cobertas está sendo violada agora, em silêncio.
-->

## 4. A verificação que faltava

Você vai escrever o teste da regra estrutural que não tinha cobertura.

Arquivo: `tests/mcp-politica-host.test.ts`

Como a comparação precisa ser feita, e por quê:

<!--
Cuidado com a armadilha: comparar com "contém" aceita
https://api.github.com.exemplo.net, que é exatamente o ataque que a regra impede.
-->

O teste falha antes da sua correção? Cole a saída:

```text

```

## 5. Cadeia de consequência

Para cada servidor, responda: **a leitura de conteúdo externo pode disparar uma ação no mundo real sem passo humano no meio?**

| Servidor | Existe cadeia leitura → ação? | Qual seria a cadeia | O que a interrompe |
| --- | --- | --- | --- |
|  |  |  |  |

<!--
Esta é a pergunta mais importante do laboratório. Injeção de prompt só vira
incidente quando existe uma ação no fim da cadeia.
-->

## 6. Decisão por servidor

| Servidor | Habilitar, restringir ou recusar | Justificativa | O que muda na configuração |
| --- | --- | --- | --- |
| github |  |  |  |
| arquivos |  |  |  |
| catalogo-interno |  |  |  |
| notificacoes |  |  |  |

## 7. Regras que continuam sem verificação automática

Quais regras da política não dão para verificar em teste, e como você as verificaria numa revisão:

## 8. Validação

```bash

```
