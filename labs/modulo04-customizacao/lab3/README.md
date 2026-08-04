# Lab 3 — Uma skill que não é acionada não existe

**Objetivo:** descobrir por que uma customização é ignorada em silêncio, consertá-la, e criar um custom agent cujo limite é estrutural — não uma instrução que o modelo pode contornar.

**Tempo sugerido:** 45 minutos

## Preparação

```bash
npm run lab -- 4/3
code labs/modulo04-customizacao/lab3/work
```

Para recomeçar do zero: `npm run lab -- 4/3 --reset`

## Cenário

Alguém criou uma skill de triagem de issue no repositório. Ela está no lugar certo, com o nome certo, e **ninguém nunca viu ela funcionar**.

Existem três issues esperando triagem em `docs/issues/`.

```bash
npm run lab:test -- 4/3
```

Este projeto tem um lint das próprias customizações rodando como teste. Skill e custom agent são artefatos versionados: se podem estar errados, podem ser verificados.

Antes de olhar o lint, faça o teste prático: peça no chat **"faça a triagem das issues em docs/issues"** e observe o que acontece. Guarde o resultado.

## Passos

1. Peça a triagem sem corrigir nada. A skill foi acionada? Registre.
2. Rode o lint e leia cada reprovação. Para cada uma, responda: por que isso impede o acionamento **ou** o uso?
3. Reescreva a skill. A `description` é o gatilho — ela não descreve a skill para uma pessoa ler, ela precisa casar com o pedido real.
4. Teste o acionamento com quatro pedidos diferentes, incluindo um que **não** deveria acionar. Uma skill que aciona em tudo é tão inútil quanto uma que nunca aciona.
5. Crie o custom agent `triador` em `.github/agents/triador.agent.md`. Escolha as ferramentas conscientemente: justifique cada uma que você conceder e cada uma que você negar.
6. Use o agente para triar as três issues. Uma delas é reproduzível agora — descubra qual e reproduza antes de classificar.
7. Preencha o resultado da triagem no formato que a sua skill define.

## O que você deve entregar

- `.github/skills/triagem-issue/SKILL.md` reescrito.
- `.github/agents/triador.agent.md` criado.
- `triagem.md` preenchido, com a triagem das três issues.

## Critérios de aceite

- [ ] `npm run lab:check -- 4/3` passa, com o lint de customizações verde.
- [ ] A `description` da skill enumera os termos de acionamento que aparecem em pedidos reais.
- [ ] A skill tem procedimento acionável e formato de saída definido.
- [ ] A skill **não** é acionada por um pedido de implementação, e isso está registrado.
- [ ] O agente `triador` declara `tools` restrito, sem coringa, e não tem permissão de editar arquivo.
- [ ] `triagem.md` justifica cada ferramenta concedida e cada ferramenta negada.
- [ ] As três issues estão classificadas com tipo, reprodutibilidade, impacto, módulos prováveis e encaminhamento.
- [ ] A issue reproduzível foi de fato reproduzida, e o entregável diz como.
- [ ] A ordem de atendimento tem um critério explícito.
- [ ] Nenhum código de `src/` foi alterado. Este laboratório é de triagem, não de correção.

## Validação

```bash
npm run lab:check -- 4/3
```

## Se travar

<details>
<summary>A skill existe. Por que ela não aparece?</summary>

Leia a `description` dela e depois leia o pedido que você fez. A ferramenta decide o acionamento comparando os dois. `"Ajuda com issues."` não casa com "prioriza esse backlog aí". Escreva a `description` com as palavras de quem pede, não com as suas.

</details>

<details>
<summary>Corrigi a description e ela ainda não muda nada</summary>

Acionar e ser útil são coisas diferentes. Se o corpo da skill diz "use bom senso", ela pode ser acionada e ainda assim não alterar nada — porque o modelo já usaria bom senso. Skill precisa de procedimento com decisões concretas e de um formato de saída.

</details>

<details>
<summary>Não sei quais ferramentas dar ao agente</summary>

Vá pela pergunta inversa: o que quebra se ele não tiver? E o que ele conseguiria fazer de errado se tiver? Repare que uma das três issues só pode ser classificada corretamente se o agente conseguir **executar** algo.

</details>

<details>
<summary>Se eu escrever "não altere arquivo" no corpo, preciso mesmo restringir tools?</summary>

Precisa. Instrução no corpo é pedido; ausência de ferramenta é impossibilidade. A diferença aparece quando o prompt do usuário insiste, ou quando o modelo "acha" que corrigir seria mais útil.

</details>

<details>
<summary>Qual issue é reproduzível?</summary>

Uma delas tem passo a passo. Execute-o. A aplicação desta pasta reproduz o comportamento relatado — rode `npm run lab:start -- 4/3` e olhe a última seção.

</details>

<details>
<summary>Devo corrigir o bug que encontrei?</summary>

Não. Triagem decide o que fazer, não faz. O encaminhamento "corrigir agora" é uma decisão, e ela vale mesmo sem a correção acontecer neste laboratório.

</details>

## Conferir com a referência

```bash
npm run lab:diff -- 4/3
```

Compare especialmente duas coisas: a lista de ferramentas negadas e o pedido que **não** deveria acionar a skill.

## Se sobrar tempo

Pegue a skill que você escreveu e tente fazê-la ser acionada em uma conversa onde ela atrapalha. Se conseguir, a `description` está larga demais — ajuste até acionar só onde deve.
