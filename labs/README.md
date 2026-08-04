# Laboratórios

Seis módulos, três laboratórios cada. Cada laboratório é **autocontido**: ele tem a sua própria cópia da aplicação no estado inicial e a sua própria solução de referência.

## Como funciona

```bash
npm run lab:list          # lista tudo
npm run lab -- 1/1        # prepara o laboratório 1 do módulo 1
```

O comando cria a pasta `work/` do laboratório a partir de `start/`. **Você só edita `work/`.**

Abra essa pasta como projeto no VS Code:

```bash
code labs/modulo01-engenharia-de-prompt/lab1/work
```

Isso importa: cada pasta de trabalho tem o seu próprio `.github/` e o seu próprio `AGENTS.md`. Se você abrir a raiz do repositório, as instruções do laboratório não são aplicadas — e vários exercícios perdem o efeito.

## Comandos

| Comando | O que faz |
| --- | --- |
| `npm run lab -- 2/3` | prepara o laboratório |
| `npm run lab -- 2/3 --reset` | **descarta o seu trabalho** e recomeça do estado inicial |
| `npm run lab:test -- 2/3` | roda os testes na sua pasta de trabalho |
| `npm run lab:build -- 2/3` | verificação de tipos |
| `npm run lab:lint -- 2/3` | ESLint |
| `npm run lab:a11y -- 2/3` | verificador de acessibilidade |
| `npm run lab:start -- 2/3` | executa a aplicação |
| `npm run lab:check -- 2/3` | roda tudo o que aquele laboratório exige |
| `npm run lab:diff -- 2/3` | compara o seu trabalho com a solução de referência |

O atalho `2/3` significa módulo 2, laboratório 3. Também funciona `modulo02/lab3`.

## Estrutura de um laboratório

```text
labs/modulo01-engenharia-de-prompt/lab1/
├── README.md      roteiro: cenário, passos, critérios de aceite e dicas
├── start/         estado inicial, gerado e imutável
├── solution/      solução de referência, incluindo o entregável preenchido
└── work/          a sua área de trabalho (criada por `npm run lab`)
```

`start/` e `solution/` são geradas por script. Não edite nada nelas: a sua alteração some no próximo `npm run build:labs`.

## Travou? Estragou? Quer recomeçar?

```bash
npm run lab -- 3/2 --reset
```

Isso apaga a sua `work/` e cria outra a partir do estado inicial. Nenhum outro laboratório é afetado — eles são independentes.

## Módulos

| Módulo | Assunto |
| --- | --- |
| [1](modulo01-engenharia-de-prompt/README.md) | Engenharia de prompt |
| [2](modulo02-engenharia-de-contexto/README.md) | Engenharia de contexto |
| [3](modulo03-ask-plan-agent/README.md) | Ask, Plan e Agent |
| [4](modulo04-customizacao/README.md) | Customização: instructions, prompt files, agents e skills |
| [5](modulo05-mcp-e-governanca/README.md) | MCP e governança |
| [6](modulo06-issue-ate-pr/README.md) | Do trabalho recebido ao pull request |

Faça os laboratórios de um módulo na ordem. Os módulos podem ser feitos na ordem que você quiser, mas a sequência acima acompanha o workshop.

## Sobre a solução de referência

Toda `solution/` traz o código **e** o entregável escrito preenchido. Ela é uma referência, não um gabarito: em vários laboratórios existe mais de uma resposta correta, e alguns entregáveis pedem decisões que dependem de contexto.

Compare depois de tentar. Comparar antes economiza tempo e não ensina nada.
