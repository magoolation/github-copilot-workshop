---
name: auditoria-acessibilidade
description: "Auditar acessibilidade do HTML gerado pelo TaskFlow. Use quando o pedido mencionar acessibilidade, a11y, WCAG, leitor de tela, nome acessível, contraste, botão de ícone, badge, label, checkbox, marcação semântica ou quando o comando check:a11y reprovar."
---
# Skill: Auditoria de acessibilidade

Esta skill audita o HTML gerado por `src/render.ts` e por qualquer módulo que produza markup.

## Quando usar

Quando o pedido envolver acessibilidade, WCAG, leitor de tela, nome acessível, dependência de cor, `aria-*`, marcação semântica, ou quando `npm run check:a11y` reprovar.

## Procedimento

1. Rode `npm run check:a11y` e leia todos os achados antes de propor qualquer mudança.
2. Para cada achado, gere o HTML da função envolvida e inspecione a string produzida. Não confie na leitura do código: confira a saída.
3. Verifique, para cada controle interativo, se existe nome acessível de verdade. `title` não conta como nome acessível.
4. Verifique se alguma informação está sendo transmitida apenas por cor ou apenas por classe CSS. O estado precisa estar escrito em texto.
5. Verifique se ícones decorativos estão marcados com `aria-hidden="true"`.
6. Verifique se listas usam marcação semântica e se todo `input` tem `label` associado por `id` único.
7. Traduza cada achado em impacto concreto para a pessoa. "Falta `aria-label`" não é impacto; "o leitor de tela anuncia apenas botão, sem dizer de qual tarefa" é.
8. Proponha a correção mínima e o teste que prova o comportamento.
9. Alerta importante: `check:a11y` é heurístico e roda sobre um caso. Passar em 7/7 não prova acessibilidade. Diga isso explicitamente quando reportar.

## Formato de saída

1. **Achados**: um item por problema, com a função envolvida.
2. **Impacto**: o que a pessoa deixa de conseguir fazer, por achado.
3. **Correção proposta**: a menor mudança possível, por achado.
4. **Testes recomendados**: um por achado, com o nome do teste.
5. **Validação**: `npm run check:a11y`, `npm test`, `npm run build`.
