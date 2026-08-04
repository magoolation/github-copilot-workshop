# Lab 1 — Transformar um pedido vago em um pedido preciso

**Objetivo:** perceber, na prática, que a qualidade da resposta do Copilot depende do que você coloca no pedido: objetivo, contexto, restrições e formato de saída.

**Tempo sugerido:** 20 minutos

## Preparação

```bash
npm run lab -- 1/1
```

O comando cria a sua área de trabalho em `labs/modulo01-engenharia-de-prompt/lab1/work/`. Abra **essa pasta** como projeto no VS Code, para que as instruções do Copilot que estão dentro dela sejam aplicadas:

```bash
code labs/modulo01-engenharia-de-prompt/lab1/work
```

Se a qualquer momento quiser recomeçar do zero:

```bash
npm run lab -- 1/1 --reset
```

## Cenário

O TaskFlow lista tarefas por prioridade para que a pessoa foque no que é mais crítico. Testes estão falhando.

Comece observando o problema:

```bash
npm run lab:test -- 1/1
```

Você vai ver **dois** testes vermelhos, em dois arquivos diferentes. Eles têm uma única causa raiz. Descobrir isso faz parte do exercício: não corrija dois lugares.

Agora imagine que a pessoa ao seu lado te manda esta mensagem no chat:

```text
arruma isso
```

É esse o pedido que você vai melhorar. O exercício **não é** consertar o código: é consertar o pedido. A correção do código é consequência.

## Passos

1. Cole o prompt ruim (`arruma isso`) no Copilot Chat, sem nenhum contexto adicional. Guarde a resposta.
2. Escreva um segundo prompt que peça **apenas o diagnóstico**, sem alterar arquivo nenhum. Ele precisa deixar explícitos:
   - **Objetivo**: o que você quer descobrir.
   - **Contexto**: quais arquivos importam e qual foi a saída do teste.
   - **Restrições**: o que o Copilot não deve fazer.
   - **Formato de saída**: como você quer receber a resposta.
3. Confira o diagnóstico contra o que você mesmo observou. Ele aponta uma linha específica?
4. Só então escreva o terceiro prompt, pedindo a **menor correção possível**.
5. Valide.

## O que você deve entregar

Preencha `prompt-antes-depois.md`, que já está na sua pasta de trabalho, com os três prompts, as três respostas e a diferença que você percebeu.

## Critérios de aceite

- [ ] `npm run lab:test -- 1/1` passa, incluindo o teste de empate de prioridade e o de paginação.
- [ ] Uma única linha de código foi alterada para resolver as duas falhas.
- [ ] `npm run lab:build -- 1/1` passa.
- [ ] A assinatura de `sortByPriority` não mudou.
- [ ] Nenhum arquivo além de `src/task.ts` e `prompt-antes-depois.md` foi alterado.
- [ ] `prompt-antes-depois.md` está preenchido, com os quatro elementos identificáveis no prompt de diagnóstico.

## Validação

```bash
npm run lab:check -- 1/1
```

## Se travar

<details>
<summary>O Copilot não encontrou o problema</summary>

Você provavelmente não deu contexto suficiente. Cole a saída do teste que falhou dentro do prompt e diga em qual arquivo está a função. O modelo não executa os seus testes.

</details>

<details>
<summary>O Copilot quis reescrever meio projeto</summary>

Falta restrição. Diga explicitamente: menor alteração possível, não mudar assinatura, não tocar em outros arquivos, não adicionar dependência.

</details>

<details>
<summary>Achei que eram dois bugs diferentes</summary>

A falha em `tests/query.test.ts` é sintoma, não causa. A consulta paginada usa a mesma ordenação por prioridade. Se você se pegar editando `src/query.ts`, pare e volte para o diagnóstico.

</details>

<details>
<summary>A correção quebrou o teste de empate</summary>

Existe um teste que exige que duas tarefas de mesma prioridade continuem na ordem original. Inclua isso como restrição no prompt e peça para o Copilot explicar por que a solução dele preserva esse comportamento.

</details>

## Conferir com a referência

Depois de tentar, compare:

```bash
npm run lab:diff -- 1/1
```

A solução em `solution/` é uma referência, não a única resposta certa.

## Se sobrar tempo

Peça ao Copilot um teste adicional que cubra o empate de prioridade com três tarefas em vez de duas, e verifique se ele realmente falharia com o código antigo.
