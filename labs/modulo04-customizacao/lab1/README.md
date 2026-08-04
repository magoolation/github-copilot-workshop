# Lab 1 — Três formas de pedir a mesma revisão

**Objetivo:** usar prompt file, custom agent e skill sobre a mesma mudança e descobrir, na prática, o que cada mecanismo enxerga e o que ele deixa passar.

**Tempo sugerido:** 30 minutos

## Preparação

```bash
npm run lab -- 4/1
code labs/modulo04-customizacao/lab1/work
```

Para recomeçar do zero: `npm run lab -- 4/1 --reset`

## Cenário

Alguém do time pegou a issue de acessibilidade, "corrigiu" `src/render.ts` e mandou para revisão. Você é quem revisa.

Comece pelo que as ferramentas automáticas dizem:

```bash
npm run lab:a11y -- 4/1
npm run lab:test -- 4/1
```

O verificador de acessibilidade está em **7/7**. Um teste está vermelho. Guarde essa contradição: ela é o assunto do laboratório.

Os artefatos de customização já existem em `.github/`, dentro da sua pasta de trabalho: dois prompt files, dois custom agents e duas skills.

## Passos

Revise a **mesma** mudança três vezes, uma por mecanismo.

1. **Prompt file.** Use `revisar-pr.prompt.md`. Anote o que ele encontrou e o que deixou passar.
2. **Custom agent.** Use o agente `code-reviewer`. Repare se ele executa comandos e o que isso muda no resultado.
3. **Skill.** Peça uma revisão de acessibilidade sem citar nenhuma skill pelo nome, e veja se alguma é acionada sozinha.
4. Compare as três. Qual encontrou o problema mais grave? Por que as outras não?
5. Escolha **um** arquivo de `.github/` e melhore-o para pegar o que passou batido. Aplique e mostre o efeito.
6. Corrija o código e valide.

## O que você deve entregar

Preencha `comparativo-customizacoes.md`, que já está na sua pasta de trabalho, e a melhoria que você aplicou em `.github/`.

## Critérios de aceite

- [ ] `npm run lab:check -- 4/1` passa.
- [ ] O problema de segurança da mudança foi identificado e corrigido.
- [ ] A acessibilidade continua em 7/7 depois da sua correção.
- [ ] `comparativo-customizacoes.md` registra, para cada mecanismo, o que ele encontrou **e** o que deixou passar.
- [ ] O comparativo responde por que a skill de acessibilidade não encontrou o problema mais grave.
- [ ] Você alterou pelo menos um arquivo de `.github/` e demonstrou o efeito da mudança.

## Validação

```bash
npm run lab:check -- 4/1
```

## Se travar

<details>
<summary>A acessibilidade está 7/7. O que pode estar errado?</summary>

Leia o teste vermelho. Depois compare `src/render.ts` com o que você esperaria de uma função que monta HTML a partir de dados do usuário. Pergunte-se o que acontece se o título de uma tarefa for `<script>alert(1)</script>`.

</details>

<details>
<summary>Por que o verificador não pega isso?</summary>

Porque ele responde a pergunta que ele sabe fazer. `check:a11y` verifica nome acessível, dependência de cor e semântica. Escape de HTML não está na lista dele — nem deveria estar, é outro assunto. Ferramenta automática verde não é sinal de mudança boa: é sinal de que aquelas perguntas específicas foram respondidas.

</details>

<details>
<summary>A skill não foi acionada</summary>

Abra `.github/skills/auditoria-acessibilidade/SKILL.md` e leia a `description`. É ela que decide o acionamento. Se o seu pedido não usa nenhum dos termos que ela lista, ela não aparece. Tente reformular o pedido e observe.

</details>

<details>
<summary>A skill foi acionada mas não achou o problema grave</summary>

Correto, e é o achado mais importante do laboratório. Ela é uma skill de acessibilidade. Escopo estreito significa que ela **não** vai te avisar do que está fora dele. Registre isso: escolher a customização errada não dá erro, dá silêncio — e silêncio parece aprovação.

</details>

## Conferir com a referência

```bash
npm run lab:diff -- 4/1
```

A referência melhorou a skill de acessibilidade com uma regra de **encaminhamento** em vez de ampliar o escopo dela. Compare com a sua escolha.

## Se sobrar tempo

Crie um prompt file de revisão focado **só** em segurança e rode sobre a mesma mudança. Compare a densidade de achados úteis com a do `revisar-pr.prompt.md` genérico.
