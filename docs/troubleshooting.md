# Troubleshooting

## Laboratórios

### `npm run lab -- 1/1` diz que start/ não existe

Os laboratórios ainda não foram gerados:

```bash
npm run build:labs
```

### "Você já tem trabalho em ... Nada foi alterado."

Proteção contra apagar o seu trabalho sem querer. Para continuar de onde parou, siga o README. Para descartar e recomeçar:

```bash
npm run lab -- 1/1 --reset
```

### Estraguei o laboratório e quero recomeçar

```bash
npm run lab -- <modulo>/<lab> --reset
```

Isso afeta só aquele laboratório. Os outros são independentes.

### Alterei algo em `start/` ou `solution/` e sumiu

Essas pastas são geradas. Toda alteração à mão nelas some no próximo `npm run build:labs`. Trabalhe apenas em `work/`.

### O Copilot ignora as regras do projeto

Quase sempre é a pasta aberta no VS Code. As instruções ficam **dentro** da pasta de trabalho do laboratório:

```bash
code labs/modulo02-engenharia-de-contexto/lab1/work
```

Abrindo a raiz do repositório, o `.github/` do laboratório não é aplicado.

### `npm test` dentro da pasta de trabalho não funciona

Rode a partir da raiz do repositório:

```bash
npm run lab:test -- 2/1
```

Rodar `npm test` de dentro de `work/` também funciona, porque a instalação da raiz é encontrada subindo a árvore de pastas. Se der erro de módulo não encontrado, use a forma acima.

### Os testes estão verdes e o laboratório diz que tem um problema

Alguns laboratórios começam sem cobertura de teste de propósito — o sintoma aparece na execução da aplicação:

```bash
npm run lab:start -- 1/2
```

O README de cada laboratório diz onde olhar.

## Ambiente

### `npm install` falha

- Confirme a versão com `node --version`. É necessário Node 22 ou superior.
- Remova `node_modules` e `package-lock.json` e instale de novo.

### Copilot não aparece na IDE

- Confirme que a extensão está instalada e que você fez login.
- Confirme que a organização habilitou o recurso.

### Agent mode, MCP ou CLI indisponíveis

- Verifique a política da organização.
- Use a demonstração gravada ou o roteiro em `demos/`.
- Não contorne política corporativa durante o workshop.
- Os laboratórios do módulo 5 **não** exigem MCP funcionando: eles trabalham sobre arquivos de configuração e código.

## Instrutor

### `npm run verify:labs` acusa problema

Rode com detalhe:

```bash
npm run verify:labs -- --verbose
npm run verify:labs -- --lab 3/2 --verbose
```

As causas mais comuns: alguém editou `labs/**/start/` à mão em vez de `labs-src/`, ou uma mudança em `app-base/` quebrou a expectativa de algum laboratório. Regenere e verifique de novo:

```bash
npm run build:labs
npm run verify:labs
```

### A aplicação das demos ficou em estado estranho

```bash
npm run demo:reset
```
