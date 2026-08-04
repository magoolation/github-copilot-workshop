# Chamado 101 — Painel mostrando tarefa errada

**Origem:** suporte, encaminhado por Operações
**Severidade:** alta
**Status:** em produção

## Relato do cliente

> Duas coisas estranhas aconteceram hoje.
>
> Primeiro: a gente excluiu uma tarefa e ela sumiu da lista, certinho. Mas a **etiqueta dela continuou aparecendo no seletor de filtros**, e não tem mais nenhuma tarefa com aquela etiqueta. Quem clica nela vê uma lista vazia e acha que perdeu dado.
>
> Segundo: uma pessoa filtrou o painel por uma etiqueta e vieram tarefas que **não têm aquela etiqueta**. Ela procurou por uma coisa e veio outra junto. O relatório daquele filtro ficou com número maior do que devia.
>
> Não sei se é o mesmo problema aparecendo de dois jeitos. Para a gente parece o mesmo: o filtro por etiqueta está trazendo tarefa que não devia.

## O que o suporte apurou

- Acontece toda vez.
- Não depende do navegador.
- Não conseguimos dizer qual etiqueta a pessoa digitou no segundo caso. Ela disse "estava procurando as tarefas de documentação".

## O que não sabemos

- Se é um problema ou dois.
- Onde está.
- Se tem outro sintoma que ninguém reportou ainda.

## O que se espera do time

Reproduzir, diagnosticar, corrigir com teste e abrir o PR. O chamado está aberto desde ontem.
