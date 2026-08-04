# Entregável — Triagem e customização (referência)

## 1. Por que a skill não é acionada

O lint das customizações reprova cinco pontos em `triagem-issue`:

| Problema | Por que isso impede o acionamento ou o uso |
| --- | --- |
| `description` com 17 caracteres: "Ajuda com issues." | A `description` é o **gatilho**. É por ela que a ferramenta decide se a skill é relevante para o pedido. "Ajuda com issues" não casa com "prioriza esse backlog", "o que a gente faz com esse chamado" nem "avalia esse bug report". |
| `description` sem enumerar termos de acionamento | Sem os termos que aparecem nos pedidos reais, a skill compete mal com o comportamento padrão do modelo. |
| Sem seção `## Procedimento` | Mesmo acionada, ela não muda nada: não há passos. "Use bom senso" é o que o modelo já faria sozinho. |
| Sem seção `## Formato de saída` | A saída fica diferente a cada rodada, e triagem que não é comparável entre issues não serve para priorizar. |
| Corpo sem conteúdo acionável | "Ela olha a issue e diz o que fazer" descreve, não instrui. |

Teste prático antes de corrigir: pedi "faça a triagem das issues em docs/issues". A skill **não** foi acionada — a resposta veio no formato livre do modelo, com um parágrafo por issue, sem classificação, sem reprodução e sem encaminhamento. Nada indicava que existia uma skill no repositório.

O detalhe que engana: o arquivo existia, estava no lugar certo e com o nome certo. Uma skill mal escrita não dá erro. Ela é ignorada em silêncio — e o silêncio parece funcionamento normal.

## 2. A skill corrigida

O que mudei na `description`: passou a começar pelo que ela faz e a enumerar os termos que aparecem nos pedidos reais — triagem, triar, classificar issue, priorizar backlog, avaliar chamado, analisar bug report, decidir o que fazer com uma issue, estimar esforço. Incluí também a situação sem palavra-chave nenhuma: "quando alguém colar o texto de uma issue pedindo o que fazer com ela".

A regra prática: a `description` não é para uma pessoa entender a skill. É para a ferramenta **reconhecer o pedido**. Escreva com as palavras de quem pede, não com as suas.

O que mudei no corpo: procedimento em nove passos, com as decisões que uma triagem precisa tomar (tipo, reprodutibilidade, impacto, conflito com o repositório, módulos, duplicidade, encaminhamento) e duas proibições explícitas — não implementar e não classificar como bug o que não foi reproduzido. E um formato de saída em tabela, para as issues ficarem comparáveis.

Teste de acionamento depois da correção:

| Pedido que você fez | Acionou? |
| --- | --- |
| "faça a triagem das issues em docs/issues" | Sim |
| "o que a gente faz com a issue 022?" | Sim |
| "prioriza esse backlog aí" | Sim |
| "corrige o bug da issue 022" | Não, e está correto |

A última linha é a mais importante. "Corrige o bug" é pedido de implementação, não de triagem. Uma skill que fosse acionada aí estaria com escopo largo demais — e escopo largo demais é o que faz uma skill aparecer na hora errada e ser desativada pelo time.

## 3. O agente `triador`

| Ferramenta | Por que ele precisa | O que quebraria sem ela |
| --- | --- | --- |
| `codebase` | Identificar quais módulos de `src/` a issue tocaria | A coluna "módulos prováveis" viraria chute |
| `search` | Achar issue duplicada ou relacionada em `docs/issues/` | Duplicidade passaria batido |
| `runCommands` | **Reproduzir** o relato antes de classificar | A issue 022 seria classificada como "não reproduzida", quando ela é reproduzível em trinta segundos |

Ferramentas negadas de propósito:

| Ferramenta negada | Por quê |
| --- | --- |
| `editFiles` | Triagem que altera arquivo deixou de ser triagem. Sem essa ferramenta, o limite é estrutural em vez de depender de o agente obedecer à instrução. |
| ferramentas de rede ou MCP externo | Nada na triagem precisa sair do repositório. Toda permissão a mais é superfície de risco sem contrapartida. |

O ponto: a lista de `tools` é a parte do agente que **não depende de o modelo cooperar**. Instrução no corpo é pedido; ausência de ferramenta é impossibilidade.

## 4. Skill ou agente: quando usar cada um

Eles resolvem problemas diferentes e por isso convivem:

- A **skill** é acionada sozinha, pela `description`, dentro da conversa que você já está tendo. Ela injeta conhecimento de domínio no momento certo, sem você lembrar que ela existe. O custo de errar é baixo: ela aparece ou não aparece.
- O **agente** é escolhido por você, começa uma sessão com identidade e, principalmente, com um conjunto de ferramentas restrito. É o mecanismo certo quando o que importa é **limitar o que pode ser feito**, não apenas orientar como fazer.

Neste laboratório: a skill garante que qualquer conversa sobre issue siga o mesmo procedimento; o agente garante que uma sessão de triagem não consiga alterar código, nem por engano nem por insistência do prompt.

## 5. Resultado da triagem

| Issue | Tipo | Reprodutibilidade | Impacto | Módulos prováveis | Encaminhamento |
| --- | --- | --- | --- | --- | --- |
| 020 | dúvida | sem informação suficiente | desconhecido | `report.ts`, `query.ts` | precisa de informação |
| 021 | funcionalidade | não se aplica | uma manhã por mês, um time | `csv.ts` | agendar |
| 022 | bug | **reproduzida** | 40 tarefas inacessíveis por filtro, time inteiro bloqueado | `store.ts` | corrigir agora |

**020:** Não há número, não há reprodução e "umas mil, acho" não é medida. Perguntas em aberto: quantas tarefas exatamente, quanto tempo é "trava um pouco", qual tela e qual navegador, e se dá para exportar a base para reproduzir. Conflito com o repositório: nenhum. Vale registrar que o TaskFlow já exporta CSV, então pedir a base é barato.

**021:** Pedido legítimo, com dor quantificada (uma manhã por mês). A exportação para CSV **já existe** em `src/csv.ts` — a issue pode ser bem menor do que parece, talvez só expor o que já existe. Perguntas em aberto: CSV resolve ou precisa ser `.xlsx` de verdade? Quais colunas, e a escolha de colunas é requisito ou desejo? Conflito com o repositório: `.xlsx` exigiria dependência nova, o que dispara a política de dependências. Isso precisa ser decidido antes de estimar.

**022:** Reproduzida. Impacto alto e concreto. Encaminhamento: corrigir agora. Perguntas em aberto: nenhuma. Conflito com o repositório: nenhum. Primeiro passo: escrever o teste que reproduz a sequência criar → trocar tags → buscar, e só depois corrigir.

Ordem sugerida: **022, 021, 020**.

Critério: impacto confirmado antes de impacto relatado, e informação disponível antes de informação faltante. A 022 é a única com impacto confirmado por reprodução. A 021 tem dor real e quantificada, mas depende de uma decisão de produto. A 020 não tem informação suficiente para ocupar ninguém — e mantê-la no topo do backlog só porque veio do suporte é como times acumulam issue que nunca fecha.

Repare que a ordem **não** seguiu a severidade declarada por quem abriu. A 022 veio marcada como "alta" e é mesmo; mas se ela viesse sem marcação, a reprodução a colocaria no topo do mesmo jeito.

## 6. Uma das issues é reproduzível agora

A **022**. O passo a passo do relato é executável direto nesta pasta:

```bash
npm run lab:start -- 4/3
```

A seção de busca por etiqueta mostra exatamente o comportamento descrito: a tarefa reetiquetada continua sendo encontrada pela etiqueta antiga e não é encontrada pela nova.

Foi isso que mudou a classificação de "relato de operações" para "bug reproduzido, corrigir agora" — e é por isso que o agente `triador` tem `runCommands`. Sem essa ferramenta, a issue mais grave das três seria arquivada como "não reproduzida".

## 7. Validação

```bash
npm run lab:test  -- 4/3
npm run lab:build -- 4/3
npm run lab:check -- 4/3
```

```text
Test Files  8 passed (8)
      Tests  86 passed (86)
```
