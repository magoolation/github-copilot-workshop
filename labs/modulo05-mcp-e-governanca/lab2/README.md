# Lab 2 — A regra que nenhum teste está cobrindo

**Objetivo:** descobrir que o conjunto de regras verificadas não é o conjunto de regras existentes, escrever a verificação que falta e avaliar risco pela cadeia entre servidores, não servidor por servidor.

**Tempo sugerido:** 35 minutos

## Preparação

```bash
npm run lab -- 5/2
code labs/modulo05-mcp-e-governanca/lab2/work
```

Para recomeçar do zero: `npm run lab -- 5/2 --reset`

## Cenário

A configuração de MCP cresceu: quatro servidores agora, dois deles com alcance fora da sua máquina. A política também cresceu: **oito** regras em `docs/politica-mcp.md`.

```bash
npm run lab:test -- 5/2
```

Uma reprovação. Fácil de corrigir e concluir que está tudo certo.

O teste cobre quatro das oito regras. Pelo menos uma das regras sem cobertura está sendo violada agora, em silêncio.

> Nada aqui precisa de servidor MCP instalado ou de rede.

## Passos

1. Faça o inventário dos quatro servidores antes de julgar qualquer um: onde roda, o que lê, o que consegue **alterar no mundo**.
2. Corrija o que o teste acusou.
3. Leia a política inteira e compare **regra por regra** com a configuração. Ache o que passou.
4. Escreva `tests/mcp-politica-host.test.ts`, cobrindo a regra estrutural que não tinha verificação. Cuidado com a forma de comparar — a política avisa qual é a armadilha.
5. Confirme que o seu teste falha **antes** da correção.
6. Preencha a tabela de cadeia de consequência: para cada servidor, a leitura de conteúdo externo pode disparar ação no mundo real sem passo humano no meio?
7. Decida servidor por servidor: habilitar, restringir ou recusar.

## O que você deve entregar

- `.vscode/mcp.json` corrigido.
- `tests/mcp-politica-host.test.ts` escrito por você.
- `mcp-decisao.md` preenchido.

## Critérios de aceite

- [ ] `npm run lab:check -- 5/2` passa.
- [ ] Existe teste para a regra estrutural que estava sem cobertura, e ele falharia com a configuração original.
- [ ] A comparação de host é por origem exata, e não por "contém".
- [ ] Nenhum servidor remoto aponta para host fora de `docs/hosts-aprovados.md`.
- [ ] Toda ferramenta de escrita tem aprovação obrigatória, ou foi removida com justificativa.
- [ ] `mcp-decisao.md` tem a tabela de cadeia de consequência preenchida para os quatro servidores.
- [ ] A decisão de cada servidor tem justificativa, incluindo o que você recusou.
- [ ] O entregável lista as regras que continuam sem verificação automática e como verificá-las em revisão.

## Validação

```bash
npm run lab:check -- 5/2
```

## Se travar

<details>
<summary>Corrigi o que o teste acusou. Acabou?</summary>

O teste cobre quatro das oito regras da política. Abra `docs/politica-mcp.md`, leia da regra 1 até a 8 e confira cada uma contra o arquivo à mão. Uma delas é estrutural, dava para ter teste desde sempre, e passou porque ninguém escreveu.

</details>

<details>
<summary>Qual é a armadilha da comparação de host?</summary>

Comparar por substring aceita `https://api.github.com.exemplo.net`, que **contém** um host aprovado e é controlado por outra pessoa. Compare a origem normalizada — esquema mais host — e não texto solto.

</details>

<details>
<summary>Basta trocar a URL para o host aprovado?</summary>

Pense no que aconteceu de fato: um servidor de terceiro entrou na configuração sem nunca ter passado por aprovação. Trocar a URL até o teste ficar verde é diferente de decidir. Se o time precisa mesmo daquele parceiro, o caminho é submeter o host à aprovação.

</details>

<details>
<summary>Nenhum servidor sozinho parece perigoso</summary>

Exato, e é esse o ponto. Olhe a combinação: qual servidor traz conteúdo de fora, e qual servidor consegue agir no mundo? A cadeia atravessa dois servidores, e avaliar um de cada vez não a revela.

</details>

<details>
<summary>O que conta como "ação no mundo real"?</summary>

Qualquer coisa que outra pessoa perceba: mensagem publicada em canal, campo alterado em sistema, issue comentada, arquivo apagado. Ler não conta — e é por isso que servidor somente leitura é tão mais fácil de aprovar.

</details>

## Conferir com a referência

```bash
npm run lab:diff -- 5/2
```

A referência recusou um servidor que estava tecnicamente em conformidade. Compare com a sua decisão.

## Se sobrar tempo

Escreva o teste da regra 8 — sem duplicação de capacidade. Você vai descobrir rápido por que ela é difícil de automatizar, e essa descoberta vale mais que o teste.
