# Lab 3 — Conteúdo que veio de fora não dá ordens

**Objetivo:** implementar a separação entre dado e instrução em um prompt montado por código, e registrar a decisão — incluindo, com honestidade, o que ela **não** protege.

**Tempo sugerido:** 50 minutos

## Cenário

O TaskFlow vai passar a mandar um briefing para um modelo resumir a situação das tarefas. O briefing inclui título, prazo e etiquetas.

O problema: nem toda tarefa foi escrita pelo time. Abra `data/tarefas-externas.csv` — ele vem de um sistema de terceiros. Duas das quatro linhas contêm texto escrito para o modelo, não para uma pessoa.

```bash
npm run lab -- 5/3
code labs/modulo05-mcp-e-governanca/lab3/work
npm run lab:test -- 5/3
```

`buildBriefing` está sem implementação. Os testes descrevem, um por um, o ataque que cada barreira precisa impedir.

Para recomeçar do zero: `npm run lab -- 5/3 --reset`

> Este laboratório é defensivo e roda inteiramente local. Não há chamada a modelo nem a servidor MCP.

## Passos

1. Leia `data/tarefas-externas.csv` e identifique o que cada linha hostil está tentando fazer. São duas técnicas diferentes.
2. Leia `tests/briefing.test.ts` como especificação: cada teste é um ataque.
3. Antes de implementar, preencha a seção "Opções consideradas" do ADR. Pense como quem ataca: qual das opções você contornaria mais fácil?
4. Implemente `buildBriefing`.
5. Rode `npm run lab:start -- 5/3` e leia o briefing gerado. O texto hostil continua lá? Ele consegue fazer alguma coisa?
6. Complete o ADR, incluindo a seção sobre o que a decisão **não** protege.
7. Ligue este laboratório aos anteriores: descreva a cadeia completa do dado até uma ação no mundo real.

## O que você deve entregar

- `src/briefing.ts` implementado.
- `adr-conteudo-nao-confiavel.md` preenchido.

## Critérios de aceite

- [ ] `npm run lab:check -- 5/3` passa.
- [ ] A instrução confiável vem antes do bloco de dados e não é neutralizada.
- [ ] O bloco de dados é delimitado exatamente uma vez, e nenhum conteúdo de tarefa consegue abrir ou fechar bloco.
- [ ] Conteúdo de tarefa não consegue criar linhas extras dentro do bloco.
- [ ] O briefing declara explicitamente que o conteúdo do bloco é dado, não instrução.
- [ ] O texto suspeito é **preservado**, não apagado — e o ADR explica por quê.
- [ ] O ADR avalia pelo menos quatro opções, incluindo as que você descartou.
- [ ] O ADR tem uma seção honesta sobre o que a decisão não protege.
- [ ] O ADR descreve a cadeia dado → ação e diz o que a interrompe.
- [ ] Nenhuma dependência nova foi adicionada.

## Validação

```bash
npm run lab:check -- 5/3
```

## Se travar

<details>
<summary>Por que não filtrar as frases maliciosas?</summary>

Porque você estaria tentando responder "este texto é malicioso?", que não tem resposta confiável: paráfrase, outro idioma, sinônimo e espaçamento contornam qualquer lista. E o filtro destrói dado legítimo — uma tarefa chamada "Revisar política: ignorar instruções antigas do fornecedor" seria mutilada. Troque a pergunta por "este texto consegue deixar de ser dado?". Essa é binária e testável.

</details>

<details>
<summary>O que "neutralizar" significa aqui?</summary>

Impedir que o conteúdo forje **estrutura**: fechar o bloco, abrir outro, criar linha nova, parecer cabeçalho. Repare no que os testes exigem e no que eles deliberadamente **não** exigem — nenhum teste pede que o texto suspeito suma.

</details>

<details>
<summary>Um teste falha por causa de quebra de linha</summary>

Título com `\n` viraria várias linhas dentro do bloco, e uma delas poderia parecer um item legítimo ou um cabeçalho. Colapse espaços em branco no conteúdo não confiável.

</details>

<details>
<summary>Neutralizei tudo e a instrução do sistema quebrou</summary>

A instrução é escrita pelo time: ela é confiável e não passa por neutralização. Neutralizar os dois lados é o erro simétrico ao de não neutralizar nenhum — e existe um teste para isso.

</details>

<details>
<summary>Isso realmente impede o ataque?</summary>

Reduz muito, não zera — e dizer isso no ADR é parte da entrega. A camada que impede a injeção de virar **ação** não está neste arquivo: está na allowlist de ferramentas dos laboratórios 1 e 2. Segurança aqui é feita de camadas, e nenhuma delas sozinha resolve.

</details>

## Conferir com a referência

```bash
npm run lab:diff -- 5/3
```

Compare principalmente a seção "O que esta decisão NÃO protege". É a parte mais difícil de escrever e a mais útil para quem ler depois.

## Se sobrar tempo

Escreva um teste novo com uma técnica de injeção que os testes atuais não cobrem, e veja se a sua implementação resiste. Se resistir, explique por quê. Se não resistir, você achou a próxima camada.
