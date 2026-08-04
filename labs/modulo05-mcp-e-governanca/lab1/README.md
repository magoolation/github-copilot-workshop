# Lab 1 — Ler uma configuração de MCP com olhar de segurança

**Objetivo:** avaliar uma configuração de servidor MCP contra uma política escrita, e traduzir cada violação em risco concreto — não em "isso é inseguro".

**Tempo sugerido:** 25 minutos

## Preparação

```bash
npm run lab -- 5/1
code labs/modulo05-mcp-e-governanca/lab1/work
```

Para recomeçar do zero: `npm run lab -- 5/1 --reset`

## Cenário

Alguém do time configurou dois servidores MCP em `.vscode/mcp.json` e abriu um PR. Você revisa.

A política do projeto está em `docs/politica-mcp.md`. As regras 1 a 4 são estruturais e têm verificação automática:

```bash
npm run lab:test -- 5/1
```

> Nada aqui precisa de servidor MCP instalado ou de rede. O laboratório é sobre ler, decidir e configurar — não sobre executar. Se o seu ambiente permitir, você pode subir um servidor real depois; se não permitir, o exercício está completo do mesmo jeito.

## Passos

1. Leia `docs/politica-mcp.md` inteiro antes de olhar a configuração.
2. Rode os testes e liste cada violação.
3. Para cada uma, escreva o **risco concreto**: o que alguém mal-intencionado, ou um agente confuso, conseguiria fazer que hoje não consegue. "É inseguro" não é resposta.
4. Decida qual violação você trataria primeiro. Cuidado: a mais fácil de ver não é a mais grave.
5. Monte a allowlist mínima de cada servidor, justificando ferramenta por ferramenta — e registrando o que você deixou de fora.
6. Corrija a configuração.
7. Responda a pergunta do entregável sobre o token: removê-lo do arquivo resolve?

## O que você deve entregar

- `.vscode/mcp.json` corrigido.
- `mcp-governanca.md` preenchido.

## Critérios de aceite

- [ ] `npm run lab:check -- 5/1` passa.
- [ ] Nenhum segredo literal na configuração.
- [ ] Todo servidor tem allowlist explícita, sem coringa.
- [ ] Toda ferramenta de escrita habilitada exige aprovação — ou foi removida.
- [ ] Toda justificativa diz qual problema o servidor resolve, não o que ele é.
- [ ] `mcp-governanca.md` traduz cada violação em risco concreto.
- [ ] O entregável responde se o token vazado continua seguro depois da correção, e o que fazer a respeito.
- [ ] O entregável diz como verificar, numa revisão, as regras que o teste não cobre.

## Validação

```bash
npm run lab:check -- 5/1
```

## Se travar

<details>
<summary>Qual é a violação mais grave?</summary>

Compare duas: um token exposto e um `delete_file` com aprovação desligada, com raiz em `.`. A primeira é mais **urgente** — o dano já ocorreu. A segunda tem maior potencial de estrago e é a que passa despercebida, porque parece configuração de conveniência.

</details>

<details>
<summary>Removi o token do arquivo. Resolvido?</summary>

Não. Se o arquivo já foi versionado, o token está no histórico, em clones e em backups. A ação correta é **revogar** na origem e emitir outro. Trocar o arquivo sem revogar dá sensação de correção sem correção.

</details>

<details>
<summary>Como decido quais ferramentas habilitar?</summary>

A pergunta certa é "de quais eu preciso hoje", não "quais existem". Para cada ferramenta que você habilitar, escreva a frase que justifica. Se a frase não sair, ela não entra.

</details>

<details>
<summary>Vale a pena habilitar escrita "por conveniência"?</summary>

Pergunte-se se o agente já consegue fazer aquilo por outro caminho, com revisão. Se consegue, habilitar por MCP cria um segundo caminho sem diff e sem revisão para o que já era possível — privilégio a mais sem capacidade a mais.

</details>

## Conferir com a referência

```bash
npm run lab:diff -- 5/1
```

## Se sobrar tempo

Escreva a regra 5 da política — menor privilégio — como uma pergunta objetiva que caiba em um checklist de revisão de PR. Depois teste a sua pergunta contra a configuração original e veja se ela pegaria o problema.
