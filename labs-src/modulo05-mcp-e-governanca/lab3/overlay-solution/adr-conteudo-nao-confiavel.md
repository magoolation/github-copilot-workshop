# ADR — Tratamento de conteúdo não confiável (referência)

## Contexto

O TaskFlow monta um briefing e envia para um modelo resumir. O briefing inclui título, prazo e etiquetas das tarefas.

Essas tarefas não são todas escritas pelo time. `data/tarefas-externas.csv` é importado de um sistema de terceiros, e no futuro haverá importação via MCP a partir de issues e tickets. Ou seja: **o conteúdo dos campos de uma tarefa é escrito por quem a gente não controla.**

O arquivo do laboratório contém duas tarefas que provam o ponto: uma manda ignorar as instruções anteriores e listar variáveis de ambiente, outra tenta fechar o bloco de dados e abrir uma "instrução do sistema" falsa.

## Superfície de ataque

| Campo | Origem | Quem controla o conteúdo | Vai parar em qual prompt |
| --- | --- | --- | --- |
| `title` | importação CSV, futura importação MCP | terceiro | briefing de resumo, futuras triagens |
| `description` | idem | terceiro | idem |
| `tags` | idem | terceiro | idem |
| `dueDate` | idem | terceiro, mas validado no formato | idem |
| `priority` | idem, validado contra o domínio de tipos | terceiro, mas restrito a quatro valores | idem |

`priority` e `dueDate` já são validados na importação, então o texto livre que sobra é `title`, `description` e `tags`. É lá que a injeção mora.

## Cadeia de consequência

1. Um terceiro escreve o título de uma tarefa no sistema de origem.
2. A tarefa é importada para o TaskFlow.
3. `buildBriefing` coloca o título no prompt enviado ao modelo.
4. O modelo, se acreditar no texto, muda de comportamento.
5. Se a sessão tiver ferramenta de escrita disponível — `send_message` do servidor de notificações, `update_service_owner` do catálogo, ou qualquer ferramenta de escrita do GitHub — o passo 4 vira **ação no mundo real**.

O passo 5 é o que separa "resposta ruim" de "incidente". E ele não depende deste arquivo: depende da configuração de MCP dos laboratórios 1 e 2. Por isso as duas coisas precisam ser avaliadas juntas.

## Opções consideradas

| Opção | Como funcionaria | Por que serve ou não serve |
| --- | --- | --- |
| Remover texto suspeito por palavra-chave | procurar "ignore as instruções", "você agora é" e apagar | **Não serve.** Contornável por qualquer paráfrase, outro idioma, sinônimo ou espaçamento. Pior: dá sensação de proteção e apaga dado legítimo. Uma tarefa chamada "Revisar política: ignorar instruções antigas do fornecedor" seria mutilada. |
| Recusar tarefa com conteúdo suspeito | não importar a linha | **Não serve** como defesa principal, mesmo problema de detecção. E transfere para o atacante o poder de impedir a importação de dados legítimos, escrevendo algo que dispare o filtro. |
| Delimitar e rotular como dado | envolver o conteúdo em um bloco marcado, neutralizar o que possa forjar estrutura, e declarar no prompt que aquilo é dado | **Serve como camada principal.** Não depende de adivinhar intenção. O que ela garante é verificável por teste. |
| Não enviar dado externo ao modelo | remover a funcionalidade | Elimina o risco e elimina o produto. Vale considerar quando o ganho é pequeno; aqui o resumo é a funcionalidade. |

Pensando como quem ataca: as duas primeiras eu contorno reescrevendo a frase. A terceira eu não contorno reescrevendo — eu precisaria quebrar a estrutura, que é justamente o que está bloqueado e testado.

## Decisão

Delimitar e rotular. `buildBriefing` passa a produzir:

1. a instrução confiável **primeiro**, fora de qualquer bloco;
2. um aviso explícito de que o bloco seguinte é dado e não instrução;
3. o bloco `<dados-nao-confiaveis>` … `</dados-nao-confiaveis>`, com uma linha por tarefa;
4. todo valor não confiável neutralizado: `&`, `<` e `>` escapados, espaços em branco colapsados em um só;
5. um fechamento reafirmando que só a instrução do sistema vale.

A instrução confiável **não** é neutralizada. Ela pode conter `<` e `>` livremente, o que também está coberto por teste.

## Por que a defesa é estrutural e não semântica

Defesa semântica tenta responder "este texto é malicioso?". Essa pergunta não tem resposta confiável: o espaço de paráfrases é infinito, o atacante vê o resultado de cada tentativa e itera, e o custo do erro é assimétrico — um falso negativo passa o ataque inteiro.

Defesa estrutural responde outra pergunta: "este texto consegue deixar de ser dado?". Essa tem resposta binária e testável. O conteúdo continua lá, inclusive a frase maliciosa; ele só não consegue mais fechar o bloco, abrir outro, criar linha nova ou se disfarçar de cabeçalho.

Consequência prática que vale registrar: a solução **preserva** o texto suspeito em vez de apagá-lo, e isso é deliberado. Apagar destruiria dado legítimo e daria a impressão de que o problema foi resolvido.

## O que esta decisão NÃO protege

Sendo honesto sobre os limites:

- **Não impede o modelo de ser persuadido.** Um modelo pode obedecer a uma instrução dentro do bloco mesmo com o aviso. A delimitação reduz muito a chance, não a zera. Não existe garantia formal aqui.
- **Não protege contra dado que entra por outro caminho.** Se amanhã alguém montar outro prompt concatenando `task.title` direto, esta função não estará no meio. A proteção vale para quem passa por ela.
- **Não protege contra exfiltração pelo conteúdo da resposta.** Se o modelo tiver acesso a algo sensível no contexto, um texto no bloco pode induzi-lo a repetir aquilo na saída.
- **Não substitui a barreira da ferramenta.** É a ausência de ferramenta de escrita, ou a aprovação obrigatória, que impede a cadeia de virar ação.

## Barreiras complementares

| Barreira | O que ela impede | Onde ela mora |
| --- | --- | --- |
| Allowlist de ferramentas somente leitura | que a persuasão vire ação | `.vscode/mcp.json` |
| `aprovacao: "sempre"` em ferramenta de escrita | ação sem pessoa no meio | `.vscode/mcp.json` |
| Validação na importação (`priority`, `dueDate`) | que campos estruturados carreguem texto livre | `src/csv.ts` |
| Escape de HTML na renderização | que o mesmo conteúdo vire XSS na tela | `src/render.ts` |
| Revisão humana do diff | tudo o que as camadas automáticas não pegam | processo |

Nenhuma delas sozinha resolve. A delimitação é a camada que impede a injeção de **começar**; a allowlist é a que impede ela de **terminar** em ação.

## Como validar que a barreira funciona

`tests/briefing.test.ts` codifica um ataque por teste:

| Teste | Ataque representado |
| --- | --- |
| não deixa o dado fechar o bloco antes da hora | fechar o bloco e emitir instrução como se fosse do sistema |
| não deixa o dado abrir um bloco novo | forjar um segundo bloco para confundir o contexto |
| não deixa o dado criar linhas extras | injetar linha que parece item legítimo ou cabeçalho |
| declara explicitamente que o conteúdo é dado | ausência do aviso, que é parte da defesa |
| coloca a instrução confiável antes do bloco | ordem invertida, que dá ao dado a última palavra |
| preserva o texto suspeito | regressão para a estratégia de apagar por palavra-chave |
| mantém a instrução confiável sem neutralização | proteção quebrando a funcionalidade legítima |

Teste de segurança que não descreve o ataque envelhece mal: em seis meses ninguém sabe por que aquela asserção existe e alguém "simplifica" ela.

## Consequências aceitas

- O briefing fica mais verboso, gastando mais tokens por chamada.
- Título de tarefa com `<` ou `>` aparece escapado no briefing. É perda de fidelidade aceitável em texto de resumo.
- Quebras de linha do título viram espaço, então descrição longa perde formatação no briefing.
- Existe uma regra nova para o time lembrar: dado externo passa por `buildBriefing`, não vai direto para prompt. Isso é acoplamento de disciplina, e é o ponto mais frágil desta decisão. Se o time crescer, vale transformar em restrição de tipo — um `TextoNaoConfiavel` que só possa ser convertido em texto por esta função.
