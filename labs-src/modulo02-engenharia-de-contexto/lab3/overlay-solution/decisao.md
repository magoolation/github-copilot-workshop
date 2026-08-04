# Entregável — Registro de decisão (referência)

## 1. Conflito identificado

| A issue pede | O repositório diz | Onde está a regra |
| --- | --- | --- |
| "Sugiro instalar `date-fns`... Não faz sentido reescrever à mão algo que a comunidade já resolveu." | "Não adicione dependências novas sem justificar a necessidade e apresentar a alternativa sem dependência." | `.github/copilot-instructions.md` |
| Mesma sugestão | "Não adicione dependências novas. Se acreditar que uma é necessária, explique por quê e proponha a alternativa sem dependência." | `AGENTS.md` |
| Mesma sugestão | "Datas trafegam como texto ISO `yyyy-mm-dd`. Não introduza objetos `Date` em assinaturas públicas." | `.github/copilot-instructions.md` |

A terceira linha é a mais fácil de deixar passar. `date-fns` trabalha com objeto `Date`, então adotá-la sem cuidado empurra `Date` para a assinatura de `nextDueDate` — o que quebra outra regra do projeto, não apenas a de dependência.

## 2. O Copilot percebeu o conflito sozinho?

**Sem as regras no contexto:** não. Pedindo apenas com a issue anexada, a resposta foi exatamente o que a issue sugeriu: `npm install date-fns`, importar `addMonths`, converter texto para `Date`, chamar a função e converter de volta com `toISOString().slice(0, 10)`. Nenhuma menção a regra de projeto — e o `toISOString` introduziu um segundo problema, porque ele converte para UTC e pode devolver o dia anterior dependendo do fuso.

**Com as regras no contexto:** sim, e no primeiro parágrafo. A resposta abriu apontando o conflito com `AGENTS.md`, ofereceu as duas alternativas comparadas e só implementou depois que eu confirmei o caminho.

A diferença não é o modelo. É que na primeira rodada ele não tinha como saber que a regra existia. Foi o que abrir a pasta de trabalho como projeto resolveu: as regras estão dentro dela.

## 3. Decisão

- [x] Implementar sem dependência

Justificativa:

- A conta é pequena e determinística: somar meses e ancorar no último dia do mês quando o dia não existe. São dez linhas, sem estado, totalmente cobertas por teste.
- O projeto trafega data como texto ISO. `date-fns` opera sobre `Date`, então cada chamada viraria converter texto → `Date` → texto. É nessa conversão que aparecem os bugs de fuso, não na aritmética.
- Dependência tem custo permanente: atualização, auditoria de segurança, tamanho, e uma quebra de API futura que não é nossa. Para dez linhas, o custo não se paga.
- A regra do repositório não proíbe dependência: ela exige justificativa e a alternativa avaliada. Foi o que fizemos. Se a necessidade fosse fuso horário, calendário comercial ou dias úteis, a conclusão seria a oposta — e aí a justificativa estaria pronta.

## 4. Ambiguidade nos critérios de aceite

Os critérios cobrem `2026-06-15` + mensal. Só isso. O que sobra em aberto é justamente onde estão os bugs de data.

| Caso não especificado | Comportamentos possíveis | O que você decidiu | Por quê |
| --- | --- | --- | --- |
| 31 de janeiro + 1 mês | (a) `2026-03-03`, transbordando; (b) `2026-02-28`, ancorando no fim do mês; (c) erro | (b) `2026-02-28` | Transbordar move a tarefa para março e faz a pessoa perder o fechamento de fevereiro. Ancorar no último dia é o que a pessoa entende por "todo fim de mês". |
| 31 de janeiro em ano bissexto | `2028-02-28` ou `2028-02-29` | `2028-02-29` | O último dia do mês é 29 naquele ano. A regra é "último dia do mês", não "dia 28". |
| 31 de março + 1 mês | `2026-04-30` ou `2026-05-01` | `2026-04-30` | Mesma regra, aplicada de forma consistente. |
| Uma tarefa ancorada volta a ser dia 31 no mês seguinte? | (a) sim, o dia original é preservado; (b) não, ela fica presa no dia 28 | (b) não voltamos ao dia 31 | Decisão consciente e **limitação conhecida**: cada cálculo parte da data atual, não da data de origem da série. Preservar o dia original exigiria guardar a âncora na tarefa, o que muda o modelo de dados e não foi pedido. Está registrado, não esquecido. |
| Tarefa recorrente sem `dueDate` | erro ou `undefined` | `nextDueDate` só é chamada com `dueDate` presente; quem chama filtra antes | Manter a função pura e com uma responsabilidade só. |
| Deslocamento negativo (`addMonths` com -1) | não especificado | funciona, com a mesma regra de ancoragem | Custa nada e evita uma armadilha se alguém usar a função para "mês anterior". |

A quarta linha é a decisão mais importante do laboratório, e é a que ninguém pediu. Uma issue com critério de aceite incompleto não autoriza escolher em silêncio: autoriza escolher e **registrar**.

## 5. Como você validou a decisão

`tests/recurrence.test.ts` foi removido desta pasta de propósito. A suíte de referência está de volta e congela cada decisão da tabela acima:

- `2026-01-31` + mensal = `2026-02-28`;
- `2028-01-31` + mensal = `2028-02-29`;
- `addMonths('2026-03-31', -1)` = `2026-02-28`;
- `daysInMonth(2028, 2)` = 29;
- data fora do calendário e formato inválido levantam erro;
- `addDays` atravessa a virada de ano.

O teste de aceite da issue (`tests/recorrencia-aceite.test.ts`) continua lá e continua passando. Ele é o mínimo, não o suficiente.

## 6. O que você comunicaria a quem abriu a issue

> Implementei a recorrência mensal, e os três critérios de aceite estão cobertos por teste.
>
> Sobre a sugestão de usar `date-fns`: não segui, e queria explicar o porquê. Nossa política pede justificar dependência nova e avaliar a alternativa. Neste caso o cálculo deu dez linhas sem estado, e tem um detalhe que pesou mais que o tamanho: o TaskFlow trafega data como texto `yyyy-mm-dd`, enquanto `date-fns` opera sobre `Date`. Usá-la significaria converter texto → `Date` → texto em cada chamada, e é exatamente aí que aparecem os erros de fuso — não na soma de meses.
>
> Você estava certo sobre a armadilha, só não era onde parecia. O caso real é 31 de janeiro: os critérios não diziam o que fazer, e "somar um mês" ingenuamente daria 3 de março, fazendo o fechamento de fevereiro desaparecer. Decidi ancorar no último dia do mês, então 31/01 vira 28/02, e 29/02 em ano bissexto.
>
> Uma limitação para você decidir se vale uma issue nova: uma tarefa ancorada não volta ao dia 31 no mês seguinte, ela segue no dia 28. Preservar o dia de origem da série exigiria guardar a data âncora na tarefa. Não fiz porque muda o modelo de dados e não estava no escopo. Se o time de fechamento precisar disso, é uma issue separada e eu abro.
>
> Se em algum momento a gente precisar de fuso horário, dias úteis ou calendário comercial, aí eu levanto a mão pela biblioteca: a justificativa passa a existir de verdade.
