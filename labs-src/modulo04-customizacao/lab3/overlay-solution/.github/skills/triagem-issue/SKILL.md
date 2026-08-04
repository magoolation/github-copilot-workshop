---
name: triagem-issue
description: "Triar uma issue do TaskFlow antes de qualquer implementação. Use quando o pedido mencionar triagem, triar, classificar issue, priorizar backlog, avaliar chamado, analisar bug report, decidir o que fazer com uma issue, estimar esforço, ou quando alguém colar o texto de uma issue pedindo o que fazer com ela."
---
# Skill: Triagem de issue

Triagem responde três perguntas: **isso é real, isso é nosso, e isso é agora**. Ela não implementa nada.

## Quando usar

Quando chegar uma issue, um bug report ou um pedido informal e a decisão pendente for o que fazer com ele — não como resolvê-lo.

## Procedimento

1. Classifique o tipo: `bug`, `funcionalidade`, `dúvida` ou `não é problema`. Um relato de lentidão sem número não é bug até ser reproduzido.
2. Julgue a reprodutibilidade: **reproduzida**, **não reproduzida** ou **sem informação suficiente**. Se o relato tem passo a passo, execute-o antes de classificar.
3. Se faltar informação para decidir, escreva as perguntas exatas que precisam ser respondidas. Perguntas específicas, não "mais detalhes por favor".
4. Estime o impacto pelo que está descrito: quantas pessoas, com que frequência, e o que elas não conseguem fazer. Impacto sem número é opinião — diga isso quando for o caso.
5. Verifique se a issue conflita com alguma regra do repositório, especialmente política de dependência e contrato de tipos. Se conflitar, registre antes de qualquer estimativa.
6. Identifique quais módulos de `src/` seriam tocados. Se não der para dizer, é sinal de que falta reprodução.
7. Aponte se existe issue relacionada ou duplicada na pasta `docs/issues/`.
8. Só então proponha o encaminhamento: `corrigir agora`, `agendar`, `precisa de informação` ou `recusar`, com uma frase de justificativa.
9. Não implemente. Não altere arquivo. Se o encaminhamento for "corrigir agora", diga qual seria o primeiro passo e pare.

## Formato de saída

Uma tabela com uma linha por issue:

| Issue | Tipo | Reprodutibilidade | Impacto | Módulos prováveis | Encaminhamento |

Depois, para cada issue, um bloco curto com:

- **Justificativa**: uma frase.
- **Perguntas em aberto**: lista, ou "nenhuma".
- **Conflito com o repositório**: o conflito, ou "nenhum".

Ao final, a ordem sugerida de atendimento e o critério usado para ordenar.
