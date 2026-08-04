# Demo 4 — Ask, Plan e Agent

**Prepara para:** módulo 3, labs 1 a 3

## Objetivo

Comparar os três níveis de autonomia no mesmo problema, e mostrar que o Agent transfere o seu trabalho de escrever para revisar.

## Preparação

```bash
npm run demo:reset
npm run demo:a11y
code demos/app
```

O verificador reprova dois pontos: botão de ícone sem nome acessível e badge de prioridade sem texto visível.

## Roteiro

1. **Ask.** `Explique os dois problemas de acessibilidade reportados em src/render.ts. Diga o impacto para quem usa leitor de tela. Não altere nada.`
   Mostre que ele traduz o problema técnico em impacto — que é o argumento para priorizar a correção.
2. **Plan.** Peça o plano de correção mínima, sem alterar arquivo, pedindo que ele **sinalize qualquer passo que vá além do mínimo**.
3. Leia o plano em voz alta com a turma. Costuma aparecer um passo do tipo "aproveitando, eu renomearia a função" ou "extrairia um componente". **Recuse esse passo na frente de todos.** É o momento mais importante da demo.
4. **Agent.** Execute o plano revisado, com critério de parada explícito: quais comandos precisam ficar verdes, o que ele não pode tocar, e o que fazer se concluir que precisa violar um limite.
5. Mostre a aprovação de comandos quando a ferramenta pedir.
6. Revise o diff **inteiro** na frente da turma, não só o resultado dos testes.
7. Rode `npm run demo:test` e `npm run demo:a11y`.

## Onde parar

Não faça a refatoração multi-arquivo aqui: é o lab 3 do módulo.

## Mensagem de fechamento

Agent não é o modo "melhor". É o modo em que o seu trabalho vira revisão de diff — e revisão só funciona se você souber o que esperar. Foi o plano que produziu essa expectativa.
