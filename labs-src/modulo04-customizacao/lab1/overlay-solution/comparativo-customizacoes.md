# Entregável — Comparativo de customizações (referência)

## 1. A mudança sob revisão

```text
7/7 verificações de acessibilidade passaram.
```

```text
FAIL  tests/render.test.ts > renderTaskButton > escapa o título
```

Conclusão antes de usar qualquer customização: **a mudança resolveu a acessibilidade e introduziu um XSS.**

Quem alterou o arquivo trocou `title` por `aria-label`, colocou texto no badge — e removeu a função `escapeHtml` junto, passando `task.title` cru para dentro do HTML. Um título de tarefa contendo `<script>` agora vira script executável na página.

Isso é o ponto do laboratório: `npm run check:a11y` está **7/7**. Verificador automático verde não é sinal de mudança boa. Ele responde a pergunta que ele sabe fazer, e escape de HTML não é uma delas.

## 2. Rodada A — prompt file

Acionamento: `/revisar-pr` no chat, com o diff no contexto.

O que encontrou:

- A ausência de escape em `renderTaskButton`, `renderTaskItem` e `renderDueDate`, classificada como bloqueante de segurança.
- O teste vermelho, citado como evidência.

O que deixou passar: não rodou comando nenhum — prompt file não executa. Reportou os comandos a rodar, o que era o combinado, mas a verificação ficou por minha conta.

## 3. Rodada B — custom agent

Acionamento: agente `code-reviewer`.

O que encontrou:

- O mesmo problema de escape, com os três pontos exatos.
- Um achado extra que o prompt file não deu: apontou que `escapeHtml` **deixou de existir** no arquivo, e que isso é diferente de "esqueceram de chamar". A função inteira foi removida, então nenhum outro ponto do arquivo tem como escapar nada.
- Rodou `npm test` e `npm run check:a11y` e reportou o resultado real, incluindo o contraste entre os dois — teste vermelho com acessibilidade 7/7.

Ele tinha permissão para rodar comando: `tools` do agente inclui `runCommands`. É uma decisão consciente registrada no arquivo do agente, não um acidente.

O que deixou passar: nada relevante nesta rodada. Foi a abordagem mais completa das três.

## 4. Rodada C — skill

Acionamento: a skill `auditoria-acessibilidade` foi acionada **automaticamente** quando eu pedi "revise a acessibilidade desta mudança". Não precisei chamar pelo nome — a `description` dela lista os termos de acionamento.

O que encontrou: 7/7 no verificador e, corretamente, o alerta que está no próprio procedimento dela — que `check:a11y` é heurístico e passar não prova acessibilidade.

O que deixou passar: **o XSS**. E isso não é defeito da skill: ela é de acessibilidade. Escape de HTML aparece nas duas conversas por coincidência de mecanismo, não de propósito.

Foi a lição mais útil do laboratório: uma skill bem escrita tem escopo estreito de propósito, e escopo estreito significa que ela **não** vai te avisar do que está fora dele. Perguntar sobre acessibilidade e receber silêncio sobre segurança não é falha da ferramenta: é falha de quem escolheu a pergunta.

## 5. Comparativo

| | Prompt file | Custom agent | Skill |
| --- | --- | --- | --- |
| Como é acionado | explicitamente, por comando | explicitamente, escolhendo o agente | automaticamente, pela `description` casar com o pedido |
| Escopo do que ele olha | o que você colocar no contexto | o que ele decidir buscar, dentro das ferramentas que tem | o domínio declarado na skill |
| Controle de ferramentas | nenhum, não executa | explícito no campo `tools` | herda a sessão |
| Encontrou o problema real? | sim | sim, e com mais precisão | não, e por design |
| Quando você usaria | tarefa recorrente e bem delimitada, sem precisar executar nada | revisão que precisa investigar e rodar validação | conhecimento de domínio que deve entrar sozinho quando o assunto aparece |

## 6. Qual delas encontrou o problema mais grave?

O custom agent, com o diagnóstico mais preciso. O prompt file achou o mesmo problema com menos detalhe. A skill de acessibilidade não achou, porque não é o assunto dela.

Por que a diferença: o agente tem **prioridades ordenadas** ("bug funcional primeiro, segurança na lista") e permissão de executar comando, então ele confronta o que o código diz com o que os testes dizem. O prompt file tem a mesma lista de foco, mas não executa nada. A skill tem escopo de propósito, e o propósito era outro.

Conclusão prática: escolher a customização errada não dá erro. Dá silêncio — e silêncio parece aprovação.

## 7. Uma melhoria que você faria nos artefatos deste repositório

Arquivo: `.github/skills/auditoria-acessibilidade/SKILL.md`

Mudança: acrescentar ao procedimento um passo que, ao inspecionar HTML gerado, verifique se todo valor vindo do domínio passa por escape — e que, encontrando um ponto sem escape, **saia do escopo de acessibilidade e reporte como segurança**, dizendo explicitamente que isso não é um achado de a11y.

Efeito observado: repetindo a rodada C com a skill alterada, ela passou a reportar o XSS, com a ressalva de que era achado fora do domínio dela e que uma revisão de segurança completa deveria ser feita à parte.

O detalhe que importa: a skill continuou estreita. Ela não virou "revisora de tudo" — ganhou uma regra de **encaminhamento**. Ampliar o escopo de uma skill até ela cobrir tudo é o caminho mais rápido para ela não ser acionada na hora certa, porque a `description` deixa de ser específica.

## 8. Correção e validação

A correção é devolver o escape a todos os valores que vêm do domínio: título, data e rótulo de prioridade.

```bash
npm run lab:test  -- 4/1
npm run lab:a11y  -- 4/1
npm run lab:build -- 4/1
npm run lab:check -- 4/1
```

```text
Test Files  7 passed (7)
      Tests  70 passed (70)
7/7 verificações de acessibilidade passaram.
```
