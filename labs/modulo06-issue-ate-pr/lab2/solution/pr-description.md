# Entregável — Descrição de pull request (referência)

## Antes: o plano

```text
1. Perguntar antes de implementar: a issue não define o que acontece quando a
   tarefa recorrente está ATRASADA. A próxima ocorrência sai da data original
   (podendo nascer no passado) ou de hoje?
2. src/lifecycle.ts: completeTask(store, id, today).
   - marcar a original como concluída via store.update
   - se recurrence !== 'none' e existir dueDate, calcular o próximo vencimento
   - criar a próxima com createTask (id NOVO) e store.add
3. Atenção: reaproveitar o id da original faz store.add lançar erro.
4. Testes para os casos não especificados: série atrasada, mensal em fim de mês,
   recorrente sem prazo, id novo, etiquetas não compartilhadas.
5. Validar: npm test, npm run build, npm run lint.
```

O passo 3 apareceu porque pedi explicitamente "liste as armadilhas de implementação antes de escrever código". Sem isso, a primeira versão gerada reaproveitava o id da tarefa original — o que quebra na hora, mas quebra com uma mensagem que parece problema de teste.

---

# PR: Conclusão de tarefa recorrente cria a próxima ocorrência

Closes #002

## Resumo

Concluir uma tarefa recorrente passa a marcar a original como concluída e a criar automaticamente a próxima ocorrência na base, preservando título, prioridade, etiquetas e cadência.

## Mudanças

| Arquivo | Mudança | Por quê |
| --- | --- | --- |
| `src/lifecycle.ts` | Novo. `completeTask` e o cálculo do próximo vencimento. | Implementa a issue. Arquivo separado porque a operação coordena `store` e `recurrence`, e não pertence a nenhum dos dois. |
| `tests/conclusao-recorrente-bordas.test.ts` | Novo. Oito casos não especificados pela issue. | Congela cada decisão tomada abaixo. |

Nenhum arquivo existente foi alterado.

## Decisões que a issue não especificou

Este é o núcleo do PR. Os critérios de aceite cobriam o caminho principal; o resto precisou de decisão.

| Caso não especificado | O que decidi | Por quê |
| --- | --- | --- |
| Tarefa recorrente **atrasada** | Avançar pela cadência a partir da data original até passar de hoje | Reancorar em hoje faria o relatório semanal migrar de segunda para quinta só porque alguém concluiu atrasado. A cadência é a promessa; a data de conclusão é acidente. |
| Tarefa recorrente **sem prazo** | Não criar próxima ocorrência | Sem data base não há o que calcular. Inventar "hoje + cadência" criaria prazo que ninguém pediu. |
| Série mensal iniciada em 31 | Ancorar no último dia do mês, e a ancoragem é permanente | Herdado de `nextDueDate`. Ver limitação conhecida abaixo. |
| Identidade da próxima ocorrência | Id novo, via `createTask` | Ver armadilha abaixo. |
| Etiquetas da próxima ocorrência | Cópia (`[...tags]`), não a mesma referência | Compartilhar o array faria editar as etiquetas de uma alterar a outra. |
| Série muito atrasada | Limite de 1000 avanços | Uma tarefa diária esquecida por anos não deve virar laço longo. |

Perguntei ao autor da issue sobre o primeiro caso antes de implementar. A resposta confirmou a leitura: "o relatório é sempre de segunda". Registro aqui porque a decisão é do produto, não minha.

## A armadilha

A primeira implementação gerada criava a próxima ocorrência reaproveitando o **id da tarefa original**. `TaskStore.add` recusa id duplicado, então isso estoura na hora — mas com uma mensagem (`Tarefa já existe`) que parece problema no teste, não no código.

A correção é usar `createTask`, que gera id novo. Existe teste explícito para isso, porque é o tipo de coisa que volta silenciosamente numa refatoração futura.

## Limitação conhecida

Uma série mensal iniciada em 31 de janeiro vira 28 de fevereiro e **permanece** no dia 28 nos meses seguintes, em vez de voltar ao dia 31. Voltar exigiria guardar a data âncora da série na tarefa, o que muda o modelo de dados e está fora do escopo desta issue.

Está coberto por teste, com comentário explicando que é decisão e não esquecimento. Se o time de fechamento precisar do comportamento ancorado, abro issue separada.

## Como validar

```bash
npm run lab:test  -- 6/2
npm run lab:build -- 6/2
npm run lab:lint  -- 6/2
```

## Casos de borda cobertos

| Caso | Comportamento |
| --- | --- |
| semanal com prazo futuro | próxima em +7 dias |
| semanal atrasada em 6 semanas | avança até o primeiro dia do ciclo depois de hoje |
| mensal iniciada em 31 de março | 30 de abril, 30 de maio, 30 de junho |
| mensal iniciada em 31 de janeiro | fica no dia 28 (limitação registrada) |
| recorrente sem prazo | não cria próxima |
| sem recorrência | não cria próxima |
| id inexistente | lança erro |
| etiquetas | próxima é encontrável por etiqueta e não compartilha o array |

## Riscos

A criação automática de tarefa altera a contagem do relatório: concluir uma recorrente mantém o total e move uma tarefa de aberta para concluída, **e** acrescenta uma aberta. Quem acompanha o número de tarefas abertas vai notar que ele não cai ao concluir recorrente. É o comportamento correto, mas é mudança perceptível — vale avisar o time antes de subir.

Onde apareceria primeiro: no relatório diário, no campo "Abertas".

## Rollback

Reverter o commit. `src/lifecycle.ts` deixa de existir e nada mais é afetado, porque nenhum arquivo existente foi alterado. As tarefas já criadas por ele permanecem na base como tarefas normais.

---

## Revisão automatizada

Ferramenta usada: agente `code-reviewer`.

| Achado | Você concordou? | O que fez |
| --- | --- | --- |
| "O laço de avanço pode não terminar se `nextDueDate` retornar a mesma data" | Sim, achado real | Já havia o limite de 1000, mas o achado me fez conferir: com `recurrence: 'none'` a função retorna `undefined` e o laço encerra. Adicionei o `break` explícito para deixar isso legível. |
| "`completeTask` deveria estar em `TaskStore`" | Não | Colocaria conhecimento de recorrência dentro do repositório de dados. `store` guarda; `lifecycle` coordena. Mantive separado e expliquei na tabela de mudanças. |
| "Falta tratar concluir uma tarefa já concluída" | Parcialmente | Hoje isso cria uma segunda ocorrência. Não está na issue e não é claramente errado. Registrei como pergunta para o produto em vez de decidir sozinho. |

O terceiro achado é o mais interessante: ele é legítimo, não está no escopo, e a resposta certa não é "corrigir" nem "ignorar" — é devolver para quem decide.

## Autoavaliação do ciclo

**Onde ajudou mais:** listar as armadilhas antes de codar. A do id teria custado uns quinze minutos de depuração confusa.

**Onde atrapalhou:** a primeira implementação reancorava a série em "hoje", sem avisar que estava tomando uma decisão de produto. Ela não estava errada por si — estava errada por ser silenciosa. Foi por isso que a pergunta ao autor da issue veio antes do código, e não depois.
