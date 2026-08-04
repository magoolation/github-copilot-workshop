# AGENTS.md

Regras para agentes de IA que atuarem **neste repositório**, que é o kit de um workshop de GitHub Copilot.

> A aplicação usada nos laboratórios tem o seu próprio `AGENTS.md`, em `app-base/AGENTS.md`, replicado em cada pasta de trabalho. As regras abaixo valem para quem mantém o material, não para quem faz os exercícios.

## O que não editar

- **Não edite `labs/**/start/` nem `labs/**/solution/`.** Essas pastas são geradas por `npm run build:labs` a partir de `app-base/` e de `labs-src/`. Qualquer alteração feita ali é perdida na próxima geração.
- **Não edite `demos/app/`.** Mesma coisa: gerada a partir de `app-base/` e `labs-src/_demo/`.
- Não edite `labs/**/work/`: é a área descartável de quem está fazendo o exercício.

## Onde alterar cada coisa

| Para mudar | Edite |
| --- | --- |
| a aplicação em todos os laboratórios | `app-base/` |
| o defeito ou a lacuna de um laboratório | `labs-src/<modulo>/<lab>/overlay-start/` |
| a solução de referência de um laboratório | `labs-src/<modulo>/<lab>/overlay-solution/` |
| o que a verificação exige de um laboratório | `labs-src/<modulo>/<lab>/lab.json` |
| o roteiro do aluno | `labs/<modulo>/<lab>/README.md` (escrito à mão) |
| os defeitos usados nas demonstrações | `labs-src/_demo/overlay/` |

Depois de qualquer mudança nessas fontes:

```bash
npm run build:labs
npm run verify:labs
```

## Regras de conteúdo

- Responda em português do Brasil.
- Preserve os problemas intencionais. Muitos arquivos deste repositório estão "errados" de propósito: ordenação invertida, escape ausente, índice fora de sincronia, configuração de MCP em violação. Corrigir sem ser pedido destrói o exercício.
- Não revele a resposta no material do aluno. Comentário do tipo "bug proposital aqui" elimina o laboratório.
- Não escreva nível de dificuldade nos arquivos de `labs/`. A progressão existe e está documentada apenas em `docs/instrutor/`.
- Ao mudar comportamento em `app-base/`, atualize os testes correspondentes e rode `verify:labs`: um laboratório pode depender daquele comportamento.
- Não adicione dependências sem justificar.
- Nunca inclua segredo, token real, endpoint de cliente ou dado pessoal. Os tokens de exemplo dos laboratórios de MCP são propositalmente falsos e devem continuar assim.
