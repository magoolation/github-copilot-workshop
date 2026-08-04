# Entregável — Geração de testes por artefato reutilizável

## 1. Ponto de partida

`tests/store.test.ts` não existe nesta pasta. O `TaskStore` está sem cobertura nenhuma.

```bash
npm run lab:test  -- 4/2
npm run lab:start -- 4/2
```

O que a saída da aplicação mostra na seção de busca por etiqueta:

```text

```

Isso está correto? Escreva o que **deveria** aparecer:

## 2. Contrato do TaskStore

Antes de gerar teste, liste o que a classe promete. Leia `src/store.ts`, inclusive o comentário do topo.

| Método | O que promete | Invariante que precisa continuar valendo |
| --- | --- | --- |
| `add` |  |  |
| `get` |  |  |
| `update` |  |  |
| `remove` |  |  |
| `byTag` |  |  |
| `tags` |  |  |

<!-- A invariante mais importante desta classe está escrita no comentário do topo do arquivo. -->

## 3. O prompt file que você criou

Caminho: `.github/prompts/gerar-testes-store.prompt.md`

Conteúdo:

```markdown

```

Por que um prompt file e não só um prompt no chat:

## 4. A instruction file

Você criou uma nova ou reusou a do módulo anterior? Registre a decisão:

## 5. Testes gerados

Quantos testes na primeira rodada:

O que faltava:

O que você teve que pedir explicitamente:

<!--
Preste atenção: um gerador de teste sem direcionamento cobre o caminho feliz de cada
método isoladamente. A invariante que atravessa dois métodos costuma ficar de fora.
-->

## 6. O que os testes revelaram

| Teste | Resultado | O que isso significa |
| --- | --- | --- |
|  |  |  |

Houve teste vermelho? Ele indica erro no teste ou erro no código?

## 7. Correção

Causa raiz:

Diff, em resumo:

## 8. Iteração no prompt file

Depois de descobrir o que faltou na primeira rodada, ajuste o prompt file e gere de novo.

O que você mudou:

O que a segunda rodada cobriu que a primeira não cobria:

<!-- É isso que diferencia um prompt file de um prompt: ele acumula aprendizado. -->

## 9. Validação

```bash

```
