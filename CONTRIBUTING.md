# Contribuindo

Este repositório é material de treinamento. As regras abaixo existem para o material continuar consistente entre os 18 laboratórios.

## O fluxo

```bash
npm install
npm run build:labs
npm run verify:labs
```

`verify:labs` é o portão de qualidade: ele confere, laboratório por laboratório, que a solução de referência passa em tudo o que promete e que o estado inicial falha exatamente onde o roteiro diz que falha. Rode antes de abrir PR.

## O que é gerado e o que é escrito à mão

| Gerado por script | Escrito à mão |
| --- | --- |
| `labs/**/start/` | `labs/**/README.md` |
| `labs/**/solution/` | `labs-src/**/lab.json` |
| `demos/app/` | `labs-src/**/overlay-start/` e `overlay-solution/` |
| | `app-base/` |
| | `demos/*.md` |

Editar uma pasta gerada não funciona: a alteração some no próximo `build:labs`. Se você se pegar fazendo isso, a mudança pertence a `app-base/` ou a um overlay.

## Ao alterar a aplicação

Uma mudança em `app-base/` chega aos 18 laboratórios. Depois dela:

1. `npm run build:labs`
2. `npm run verify:labs`
3. Se algum laboratório reprovar, decida: o overlay dele precisa acompanhar a mudança, ou a mudança em `app-base/` estava errada?

## Ao criar um laboratório

1. `labs-src/<modulo>/<lab>/lab.json` com título, tempo, entregáveis e o bloco `esperado`.
2. `overlay-start/` com o mínimo necessário para criar o problema.
3. `overlay-solution/` com a solução **e** o entregável escrito preenchido.
4. `labs/<modulo>/<lab>/README.md` com cenário, passos, critérios de aceite verificáveis e dicas em `<details>`.
5. `npm run build:labs && npm run verify:labs`.

Prefira `restaurarNaSolucao` a duplicar um arquivo inteiro em `overlay-solution/`: assim a solução acompanha automaticamente qualquer correção futura no `app-base/`.

## Regras de conteúdo

- Não revele a resposta no material do aluno.
- Não escreva nível de dificuldade em `labs/`. A progressão fica em `docs/instrutor/`.
- Critério de aceite tem que ser conferível por comando ou por inspeção objetiva.
- Toda decisão que o laboratório pede ao aluno precisa ter uma resposta defensável na solução — inclusive as decisões de "não fazer".
- Mantenha os exemplos pequenos o bastante para caber em uma tela em sala.
- Não adicione dados reais de cliente. Não adicione segredos.
- Revalide os links de `docs/referencias-oficiais.md` antes de publicar uma nova edição.
