# Guia do instrutor — laboratórios

> Este documento é para quem conduz o workshop. Ele contém a progressão de dificuldade, que **não** aparece no material do aluno de propósito.

## Como a progressão funciona

Cada módulo tem `lab1`, `lab2` e `lab3`, em dificuldade crescente. Para o aluno, são apenas três laboratórios em sequência. Nada no material dele diz "fácil", "médio" ou "difícil", e não existe rótulo de nível em nenhum README.

Isso é deliberado. Rótulo de dificuldade faz quem se considera avançado pular o primeiro e quem se considera iniciante desistir do terceiro. Sem rótulo, cada pessoa vai até onde chega no tempo disponível, e o ponto de parada é informação útil para você.

Os eixos que crescem entre lab1, lab2 e lab3:

| Eixo | lab1 | lab2 | lab3 |
| --- | --- | --- | --- |
| Onde está o problema | apontado | sintoma sem causa | nem se sabe quantos são |
| Testes | existem e falham | parcialmente removidos | ausentes ou só de aceite |
| Arquivos afetados | um | um ou dois | dois ou mais |
| Decisão de escopo | nenhuma | alguma | é o cerne do exercício |
| Entregável escrito | preenchimento guiado | análise comparativa | decisão registrada e defendida |

## Matriz completa

| Módulo | lab1 | lab2 | lab3 |
| --- | --- | --- | --- |
| 1 — prompt | 20 min. `sortByPriority` invertido, dois testes vermelhos, alvo nomeado. | 30 min. Dois sintomas relatados, testes de relatório removidos, causas diferentes no mesmo arquivo. | 40 min. Importação de CSV com três defeitos independentes, sem teste, casos de borda por conta do aluno. |
| 2 — contexto | 25 min. `formatTaskLine` com convenção em documento separado; o teste cobre 1 de 6 regras. | 35 min. Busca com acento e campos; criar instruction file com `applyTo` e provar o efeito. | 45 min. Issue que pede dependência proibida pelo repositório, com virada de mês não especificada. |
| 3 — Ask/Plan/Agent | 25 min. Dois achados de a11y em um arquivo, testes existentes. | 35 min. Quatro achados, testes removidos, ordem entre correções importa, recusar passo do plano. | 50 min. Refatoração em quatro arquivos, escape duplo, agente em loop, reverter excesso. |
| 4 — customização | 30 min. Comparar prompt file, agent e skill sobre uma mudança com XSS e a11y 7/7. | 40 min. Criar prompt file que gera a suíte do `TaskStore` e descobrir o bug de invariante. | 45 min. Consertar skill que nunca aciona, criar agente com `tools` restrito, triar três issues. |
| 5 — MCP | 25 min. Quatro violações de política em `mcp.json`, com teste que as acusa. | 35 min. Quatro servidores, oito regras, teste cobre quatro; escrever a verificação que falta. | 50 min. Implementar separação dado/instrução em `buildBriefing` e escrever a ADR. |
| 6 — issue até PR | 30 min. Issue completa, plural no resumo, um teste existente precisa mudar. | 45 min. Requisito ambíguo (recorrente atrasada) e armadilha de id duplicado. | 60 min. Chamado de produção, dois bugs independentes, cliente diz que é um só. |

Soma dos tempos sugeridos: cerca de 10 horas. **Ninguém faz tudo em 8 horas, e não é para fazer.**

## Como usar em uma turma de 8 horas

Sugestão de recorte:

- Todos fazem o `lab1` de cada módulo. São 2h35 somados, o que cabe.
- Quem termina cedo segue para o `lab2` do mesmo módulo, sem esperar a turma.
- O `lab3` fica para quem tem experiência prévia, e como material pós-workshop.
- Nos módulos 4 e 5, se o tempo apertar, o `lab1` sozinho já entrega a mensagem central.

Você não precisa anunciar esse recorte. Basta abrir cada bloco com "façam o lab1; quem terminar segue para o próximo".

## Sinais para observar durante os labs

| Sinal | O que provavelmente está acontecendo |
| --- | --- |
| A pessoa abriu a raiz do repositório no VS Code | As instruções de `.github/` do lab não estão sendo aplicadas. Metade do módulo 2 e do 4 perde o efeito. É o problema mais comum. |
| Corrigiu o segundo sintoma no lugar errado (módulo 1, lab2) | Pulou o diagnóstico. Bom momento para trazer a turma de volta ao "peça a causa antes da correção". |
| Aceitou todos os achados do revisor automático | Vale interromper: mostre um falso positivo real. É a lição do módulo 6. |
| O agente alterou o teste para ficar verde | Melhor coisa que pode acontecer na sala. Pare tudo e mostre para todos. |
| Terminou o lab3 do módulo 3 em 20 minutos | Provavelmente aceitou a heurística de detectar HTML pelo `<`. Peça para explicar por que isso é um caminho de XSS. |

## Manutenção do material

O código dos 18 laboratórios **não** é editado à mão. Ele é gerado:

```bash
npm run build:labs     # regenera start/ e solution/ de todos os labs e demos/app
npm run verify:labs    # roda os testes de verdade e confere lab por lab
```

Fonte da verdade:

- `app-base/` — a aplicação limpa, com todos os testes verdes.
- `labs-src/<modulo>/<lab>/overlay-start/` — o que muda para criar o problema.
- `labs-src/<modulo>/<lab>/overlay-solution/` — o que muda para chegar na solução.
- `labs-src/<modulo>/<lab>/lab.json` — metadados e o que `verify:labs` deve conferir.

Uma correção em `app-base/` se propaga para os 18 laboratórios com um comando. Um arquivo editado à mão em `labs/**/start/` é perdido no próximo `build:labs`.

Os READMEs dos laboratórios, em `labs/<modulo>/<lab>/README.md`, são escritos à mão e **não** são gerados.

## Antes do evento

```bash
npm install
npm run build:labs
npm run verify:labs
```

`verify:labs` confere, para cada laboratório, que a solução passa em tudo o que ela promete e que o estado inicial falha exatamente onde o roteiro diz que falha. Ele leva alguns minutos porque executa os testes de verdade. Rode na véspera.
