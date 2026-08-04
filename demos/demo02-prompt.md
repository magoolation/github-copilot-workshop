# Demo 2 — De prompt ruim para prompt útil

**Prepara para:** módulo 1, labs 1 a 3

## Objetivo

Demonstrar que objetivo, contexto, restrições e formato de saída mudam a resposta — e que pedir diagnóstico antes de correção evita mudança ampla e não pedida.

## Preparação

```bash
npm run demo:reset
npm run demo:test
code demos/app
```

## Roteiro

1. Mostre a saída de `npm run demo:test`. **Dois** testes falham, em dois arquivos diferentes.
2. Pergunte à turma: são dois bugs? Deixe a pergunta no ar.
3. Use o prompt ruim: `arruma isso`. Mostre a resposta: escopo indefinido, ou refatoração de coisa que não tem problema.
4. Agora o prompt de diagnóstico, sem pedir correção:

```text
Objetivo: descobrir a causa raiz da falha do teste "coloca a prioridade mais crítica primeiro".

Contexto: sortByPriority está em src/task.ts. Os pesos estão em PRIORITY_WEIGHT,
em src/types.ts. A saída de `npm test` está abaixo.

<colar a saída>

Restrições:
- Não altere nenhum arquivo. Quero apenas o diagnóstico.
- Diga se a segunda falha, em tests/query.test.ts, tem a mesma causa.

Formato de saída:
1. Causa raiz em uma frase.
2. A linha exata responsável.
3. As duas falhas têm a mesma causa? Justifique.
```

5. Mostre que o diagnóstico é conferível: ele aponta uma linha, e dá para olhar.
6. Só então peça a correção mínima, com restrição explícita: uma linha, sem mudar assinatura, preservando o empate de prioridade.
7. Rode `npm run demo:test` de novo.

## Onde parar

O ganho não veio de um modelo melhor. Veio do pedido. Faça esse ponto de forma explícita.

## Mensagem de fechamento

Prompt bom é barato e o efeito é imediato. No lab 1 vocês fazem este exercício; nos labs 2 e 3 ninguém vai dizer qual é o arquivo.
