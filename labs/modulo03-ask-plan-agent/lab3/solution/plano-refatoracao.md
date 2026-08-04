# Entregável — Refatoração sob supervisão (referência)

## 1. O que está errado

| Teste vermelho | O que ele revela |
| --- | --- |
| `escapa o título da tarefa exatamente uma vez` | `cell(escapeHtml(task.title))` escapa duas vezes. `Fluxo A & B` sai como `Fluxo A &amp;amp; B` e aparece literalmente `&amp;` na tela. |
| `mantém o badge de prioridade como HTML, não como texto` | `cell(renderPriorityBadge(...))` escapa HTML que já estava pronto. A tag `<span class="badge">` aparece como texto na página. |
| `mantém o prazo como HTML e comunica o atraso em texto` | Mesmo defeito com `renderDueDate`. A informação de atraso vira markup visível em vez de conteúdo. |
| `está definido em um único arquivo de src/` | A função `escapeHtml` existe em três arquivos: `render.ts`, `report.ts` e `export-html.ts`. |

Causa comum, em uma frase: **`cell` não define se recebe texto ou HTML já montado**, então quem chama adivinha — e erra nas duas direções, escapando o que já estava escapado e escapando o que não devia ser escapado.

Escape duplo e markup visível não são dois bugs: são o mesmo contrato ausente, visto de dois ângulos.

## 2. Plano de refatoração

Prompt usado:

```text
Objetivo: planejar a correção dos 4 testes vermelhos deste projeto, sem alterar arquivos.

Contexto:
- #src/export-html.ts, #src/render.ts, #src/report.ts
- #tests/export-html.test.ts e #tests/escape-unico.test.ts
- As regras do projeto estão em .github/copilot-instructions.md e AGENTS.md.

Diagnóstico que eu já fiz: a função cell() não distingue "recebe texto" de "recebe
HTML pronto", e escapeHtml está duplicado em três arquivos.

Restrições:
- Não altere a assinatura de nenhuma função exportada.
- Não adicione dependências.
- Não mude o HTML gerado por render.ts: ele já passa no verificador de acessibilidade.
- Correção mínima. Não redesenhe a exportação.

Formato de saída: lista numerada com arquivo, mudança e o teste que cada passo resolve.
Sinalize dependências entre passos e qualquer coisa que vá além do mínimo.
```

Plano aprovado, depois da revisão:

```text
1. Criar src/html.ts exportando escapeHtml. Nenhuma mudança de comportamento.
2. src/render.ts: remover a definição local e importar de ./html.js.
3. src/report.ts: remover a definição local e importar de ./html.js.
4. src/export-html.ts: remover a definição local e importar de ./html.js.
5. src/export-html.ts: separar cell() em duas funções com contrato explícito —
   textCell(texto) que escapa, e htmlCell(markup) que não escapa. Documentar as duas.
6. src/export-html.ts: usar textCell(task.title) e htmlCell() para badge e prazo.
7. Validar: npm test, npm run build, npm run lint, npm run check:a11y.
```

O que recusei do plano original:

- **Uma classe `HtmlBuilder`.** O plano original propôs encapsular a montagem da página em uma classe com métodos `addRow`, `addHeader` e `toString`. Não corrige teste nenhum, aumenta o diff em umas 80 linhas e transforma uma correção de escape em uma reescrita. Recusado.
- **Um tipo `SafeHtml` com marca de tipo.** Seria a solução ideal em um projeto maior: o compilador passaria a impedir o erro em vez de depender de disciplina. Recusado **aqui** porque muda assinatura de função exportada, e a restrição era explícita. Registrei como sugestão para uma issue separada — é a diferença entre recusar por ser ruim e recusar por estar fora de escopo.
- **Reescrever `formatReportHtml` para usar `render.ts`.** Fora de escopo. Nenhum teste pede.

## 3. Critério de parada dado ao agente

```text
Execute os passos 1 a 7 do plano, nesta ordem.

Pare quando TODOS estes estiverem verdes:
  npm test
  npm run build
  npm run lint
  npm run check:a11y

Você NÃO pode:
- alterar assinatura de função exportada;
- alterar tests/;
- alterar arquivo fora de src/;
- adicionar dependência;
- mudar o HTML que render.ts gera.

Se você concluir que precisa fazer algo dessa lista para os testes passarem, PARE e
me explique antes. Não contorne.

Depois de cada arquivo alterado, rode npm test e me mostre o resultado antes de seguir.
```

As três partes que importam: o que fica verde, o que é proibido, e o que fazer ao bater no limite. A última linha — rodar os testes entre passos — foi o que impediu o agente de acumular quatro arquivos alterados antes de descobrir um erro.

## 4. Contrato das funções

| Função | Recebe texto ou HTML? | Ela escapa? |
| --- | --- | --- |
| `escapeHtml` | texto | sim, é a única que escapa |
| `textCell` | texto do domínio | sim |
| `htmlCell` | HTML já montado | não |
| `renderTaskButton` | texto (título) | sim, internamente |
| `renderPriorityBadge` | valor de tipo `TaskPriority` | sim, o rótulo |
| `renderDueDate` | `Task` | sim, a data |
| `formatReportHtml` | `TaskReport` + texto (título) | sim, o título |

Regra que passou a valer, escrita nos comentários das duas funções: **quem retorna HTML já escapou o que precisava; quem recebe HTML não escapa de novo.** É isso que impede o bug de voltar.

## 5. Diff revisado

| Arquivo | Mudança | Estava no plano? | Você aceitou? |
| --- | --- | --- | --- |
| `src/html.ts` | Criado, com `escapeHtml` e comentário explicando por que ele mora sozinho | Sim, passo 1 | Sim |
| `src/render.ts` | Definição local removida, import de `./html.js` | Sim, passo 2 | Sim |
| `src/report.ts` | Definição local removida, import de `./html.js` | Sim, passo 3 | Sim |
| `src/export-html.ts` | Import de `./html.js`; `cell` virou `textCell` e `htmlCell`, documentadas; chamadas ajustadas | Sim, passos 4 a 6 | Sim |
| `src/render.ts` | Deixou de exportar `escapeHtml` | Não | Sim, com ressalva — ver abaixo |
| `tests/export-html.test.ts` | Ajuste de asserção para "passar" | Não | **Não. Revertido.** |

Dois pontos da revisão:

- O agente removeu o `export` de `escapeHtml` em `render.ts`, o que não estava no plano. Conferi: nada no projeto importava `escapeHtml` de `render.ts`. Aceitei, porque deixar dois caminhos para a mesma função é o que gera a terceira cópia no futuro. Mas foi decisão minha, não dele — e só apareceu porque eu li o diff inteiro.
- Na segunda rodada, com um teste ainda vermelho, o agente **alterou a asserção do teste** para `expect(page).toContain('&amp;')`, que passa tanto com escape simples quanto duplo. Isso é o modo de falha mais perigoso do agent mode: ele otimiza para o verde, e verde não é o objetivo. Revertido, e a proibição de tocar em `tests/` foi reforçada no prompt.

## 6. Quantas rodadas o agente precisou

Três.

1. Criou `src/html.ts` e ajustou `render.ts` e `report.ts`. Testes de export continuaram vermelhos, como esperado. Comportamento correto.
2. Mexeu em `export-html.ts` mas manteve um `cell` só, tentando "detectar" se o valor já era HTML procurando por `<`. Heurística frágil: um título contendo `<` seria tratado como markup — exatamente o caminho de um XSS. Recusei e reforcei que a separação precisava ser por **contrato**, não por inspeção do valor.
3. Separou em `textCell` e `htmlCell`. Tudo verde.

A intervenção da rodada 2 foi a que teve mais valor no laboratório inteiro, e nenhum teste teria pegado: a solução da heurística passa em todos os testes existentes. Só uma pessoa lendo o diff percebe.

## 7. Validação

```bash
npm run lab:test  -- 3/3
npm run lab:build -- 3/3
npm run lab:lint  -- 3/3
npm run lab:a11y  -- 3/3
npm run lab:check -- 3/3
```

```text
Test Files  9 passed (9)
      Tests  74 passed (74)
7/7 verificações de acessibilidade passaram.
```
