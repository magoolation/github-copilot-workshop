# GitHub Copilot Workshop — Da teoria ao fluxo agêntico completo

Material executável de um workshop de 8 horas sobre GitHub Copilot: fundamentos, engenharia de prompt, engenharia de contexto, modos Ask/Plan/Agent, customização, MCP e um ciclo completo de desenvolvimento assistido.

São **6 módulos com 3 laboratórios cada**. Cada laboratório é autocontido: traz a sua própria cópia da aplicação no estado inicial, a sua própria solução de referência e um comando para recomeçar do zero.

> **Antes de publicar para uma turma**, revise nomenclaturas, modelos, preços, recursos em preview e políticas da sua organização nas fontes de `docs/referencias-oficiais.md`.

## Objetivos

Ao final, o participante deve conseguir:

- Escrever prompts com objetivo, contexto, restrições e formato de saída — e pedir diagnóstico antes de correção.
- Levar o contexto certo ao modelo, e decidir o que **não** anexar.
- Escolher entre Ask, Plan e Agent sabendo qual trabalho cada modo transfere para ele.
- Criar instructions, prompt files, custom agents e skills, e saber qual mecanismo serve para quê.
- Avaliar MCP com postura de governança: allowlist, aprovação, cadeia de consequência e conteúdo não confiável.
- Conduzir um ciclo issue → plano → implementação → testes → revisão → PR, decidindo o que a issue não especificou.

## Setup

Pré-requisitos: Git, Node.js 22+, VS Code com as extensões do GitHub Copilot, e uma conta GitHub com Copilot habilitado.

```bash
npm install
npm run build:labs
npm run lab:list
```

Detalhes em `docs/setup.md`. Problemas comuns em `docs/troubleshooting.md`.

## Para o participante

```bash
npm run lab -- 1/1                                  # prepara o laboratório
code labs/modulo01-engenharia-de-prompt/lab1/work   # abra ESTA pasta como projeto
```

Você edita apenas `work/`. Para recomeçar do zero a qualquer momento:

```bash
npm run lab -- 1/1 --reset
```

Todos os comandos estão em [`labs/README.md`](labs/README.md).

## Para o instrutor

- Roteiros das demonstrações em `demos/`, cada um apontando para qual laboratório ele prepara.
- A aplicação das demos é `demos/app`, descartável: `npm run demo:reset` devolve o estado inicial.
- Progressão de dificuldade, matriz completa, recorte para 8 horas e sinais para observar em sala: `docs/instrutor/guia-dos-laboratorios.md`.
- Antes do evento, rode `npm run verify:labs`.

## Estrutura do repositório

```text
.
├── app-base/       Aplicação TaskFlow no estado limpo. Fonte de todos os laboratórios.
├── labs-src/       Autoria: o que cada laboratório muda em relação ao app-base.
├── labs/           Material do aluno: README, start/, solution/ e work/ por laboratório.
├── demos/          Roteiros do instrutor e a aplicação usada nas demonstrações.
├── docs/           Setup, troubleshooting, referências e guia do instrutor.
├── scripts/        Geração dos laboratórios, área de trabalho e verificação.
└── .github/        Instruções para quem mantém este repositório.
```

A aplicação usada nos laboratórios é o **TaskFlow**, um gerenciador de tarefas em TypeScript com nove módulos: tipos, regras de tarefa, recorrência, consulta, repositório com índice, CSV, renderização, relatório e a demonstração. A documentação dela está em `app-base/README.md`.

## Como o material é mantido

Os 18 laboratórios são **gerados**, não editados à mão:

```bash
npm run build:labs     # regenera start/ e solution/ a partir de app-base + overlays
npm run verify:labs    # confere que toda solução passa e todo estado inicial falha onde deve
```

Uma correção em `app-base/` chega aos 18 laboratórios com um comando. Um arquivo editado à mão em `labs/**/start/` é perdido na próxima geração.

Os READMEs dos laboratórios são escritos à mão e não são gerados.

## Aviso de segurança

Não coloque segredos, tokens, chaves de API, dados pessoais ou dados de cliente neste repositório. Os arquivos de MCP dos laboratórios são exemplos didáticos — inclusive os que contêm violações de propósito — e não devem ser usados como base de configuração real sem revisão.
