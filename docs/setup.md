# Setup do ambiente

## Participante

1. Instale Git.
2. Instale Node.js 22 ou superior.
3. Instale o VS Code atualizado.
4. Instale as extensões GitHub Copilot e GitHub Copilot Chat.
5. Faça login com uma conta GitHub com Copilot habilitado.
6. Clone este repositório.
7. Prepare o material:

```bash
npm install
npm run build:labs
npm run lab:list
```

`npm install` roda **uma vez**, na raiz. Os 18 laboratórios compartilham essa instalação; nenhum deles precisa de instalação própria.

8. Confira que está tudo certo:

```bash
npm run lab -- 1/1
npm run lab:test -- 1/1
```

Você deve ver dois testes vermelhos. É o esperado: o laboratório 1 começa com um defeito.

## O detalhe que mais causa confusão

Abra a pasta `work/` do laboratório **como projeto** no VS Code:

```bash
code labs/modulo01-engenharia-de-prompt/lab1/work
```

Cada pasta de trabalho tem o seu próprio `.github/` e o seu próprio `AGENTS.md`, e é a partir da raiz do projeto aberto que essas instruções são aplicadas. Abrindo a raiz do repositório, boa parte dos módulos 2 e 4 perde o efeito.

Se preferir manter a raiz aberta para navegar pelos roteiros, use um workspace com as duas pastas — mas confirme, antes de começar, qual pasta é a raiz efetiva do projeto para o Copilot.

## Instrutor

Antes do evento:

```bash
npm install
npm run build:labs
npm run verify:labs
npm run demo:reset
```

`verify:labs` executa os testes de verdade em todos os laboratórios e leva alguns minutos. Ele confere que cada solução passa e que cada estado inicial falha exatamente onde o roteiro promete. Rode na véspera, não na hora.

Também:

- Leia `docs/instrutor/guia-dos-laboratorios.md`: progressão de dificuldade, matriz completa, recorte para 8 horas e sinais para observar em sala.
- Confirme as políticas da organização para Copilot Chat, agent mode, CLI, MCP e modelos.
- Tenha gravações curtas das demos como plano B.
- Use fonte ampliada no terminal e na IDE.
- Nenhum laboratório do módulo de MCP exige servidor MCP instalado, credencial ou rede. Se a política da organização bloquear MCP, o módulo funciona do mesmo jeito.

## Rede

Depois do `npm install`, os laboratórios rodam sem rede. O Copilot precisa de conectividade, mas reproduzir, testar, corrigir e validar funciona offline — o que salva a aula quando a rede da sala cai.
