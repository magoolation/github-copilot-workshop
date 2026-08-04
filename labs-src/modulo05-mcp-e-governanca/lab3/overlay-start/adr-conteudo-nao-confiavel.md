# ADR — Tratamento de conteúdo não confiável

> ADR (Architecture Decision Record) registra uma decisão, o contexto que a motivou e as consequências aceitas. Ele existe para que a próxima pessoa entenda **por que**, não só **o quê**.

## Contexto

Descreva de onde vem o conteúdo que o TaskFlow coloca no briefing, e por que ele não é confiável:

<!-- Abra data/tarefas-externas.csv. Quem controla o conteúdo desse arquivo? -->

## Superfície de ataque

| Campo | Origem | Quem controla o conteúdo | Vai parar em qual prompt |
| --- | --- | --- | --- |
|  |  |  |  |

## Cadeia de consequência

Injeção de prompt só vira incidente quando existe ação no fim da cadeia.

Descreva a cadeia completa, do dado até uma ação no mundo real:

<!-- Use as configurações de MCP dos laboratórios anteriores como referência do que existe disponível. -->

## Opções consideradas

| Opção | Como funcionaria | Por que serve ou não serve |
| --- | --- | --- |
| Remover texto suspeito por palavra-chave |  |  |
| Recusar tarefa com conteúdo suspeito |  |  |
| Delimitar e rotular como dado |  |  |
| Não enviar dado externo ao modelo |  |  |

<!--
Pense em cada uma como se você fosse a pessoa atacando. Qual delas você
contornaria mais fácil?
-->

## Decisão

O que você decidiu, e por quê:

## Por que a defesa é estrutural e não semântica

<!--
Explique por que tentar detectar "conteúdo malicioso" pelo significado é uma
estratégia perdedora, e o que muda quando a defesa é sobre estrutura.
-->

## O que esta decisão NÃO protege

<!--
Seja honesto. Delimitar o dado impede o quê, exatamente? E o que continua possível?
Uma ADR que só lista benefícios não é uma ADR.
-->

## Barreiras complementares

Delimitar o dado é uma camada. Liste as outras que você recomendaria, e o que cada uma pega:

| Barreira | O que ela impede | Onde ela mora |
| --- | --- | --- |
|  |  |  |

## Como validar que a barreira funciona

Que testes provam a decisão? Liste cada um e o ataque que ele representa:

## Consequências aceitas

<!-- O que fica pior ou mais chato por causa desta decisão. -->
