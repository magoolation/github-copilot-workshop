# Entregável — Refatoração sob supervisão

## 1. O que está errado

```bash
npm run lab:test -- 3/3
```

| Teste vermelho | O que ele revela |
| --- | --- |
|  |  |
|  |  |
|  |  |

Escreva, em uma frase, qual é a **causa comum** por trás dos defeitos de escape:

<!-- Dica: pense na diferença entre "receber texto" e "receber HTML já montado". -->

## 2. Plano de refatoração

Prompt usado para gerar o plano:

```text

```

Plano aprovado, depois da sua revisão:

```text

```

O que você recusou do plano original e por quê:

## 3. Critério de parada dado ao agente

<!--
Três partes: o que precisa ficar verde, o que o agente NÃO pode tocar,
e o que ele deve fazer quando bater em um limite.
-->

```text

```

## 4. Contrato das funções

Depois da refatoração, para cada função que gera HTML, diga o que ela **recebe**:

| Função | Recebe texto ou HTML? | Ela escapa? |
| --- | --- | --- |
|  |  |  |

<!--
Este é o coração do laboratório. Um bug de escape duplo é sempre um contrato mal
definido: alguém não sabia se o valor que chegou já estava escapado.
-->

## 5. Diff revisado

| Arquivo | Mudança | Estava no plano? | Você aceitou? |
| --- | --- | --- | --- |
|  |  |  |  |

O agente fez algo além do combinado? O que você reverteu?

<!-- Se ele não excedeu em nada, registre isso. Mas confira o diff inteiro antes de afirmar. -->

## 6. Quantas rodadas o agente precisou

<!-- Ele acertou de primeira? Rodou os testes sozinho? Em que ponto você interveio? -->

## 7. Validação

```bash

```
