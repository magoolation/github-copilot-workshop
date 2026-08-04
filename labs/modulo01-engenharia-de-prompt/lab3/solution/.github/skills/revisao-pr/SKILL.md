---
name: revisao-pr
description: "Revisar uma mudança do TaskFlow como pull request. Use quando o pedido mencionar revisão, review, code review, revisar PR, analisar diff, avaliar mudança antes do merge, achar bug em código novo ou conferir se falta teste."
---
# Skill: Revisão de PR

## Quando usar

Quando o pedido for revisar uma mudança, um diff, um PR, ou avaliar se algo está pronto para merge.

## Procedimento

1. Estabeleça o que a mudança deveria fazer. Se houver issue ou critério de aceite, use como referência. Sem referência, pergunte antes de revisar.
2. Leia o diff inteiro antes de comentar qualquer coisa. Achado isolado sem visão do conjunto gera comentário contraditório.
3. Verifique correção funcional: a mudança faz o que promete, incluindo os casos de borda do domínio?
4. Verifique se a mudança introduziu regra de negócio duplicada. Procure a mesma lógica já implementada em outro módulo.
5. Verifique se alguma conversão de dado externo usa `as` em vez de validação em tempo de execução.
6. Verifique cobertura: existe teste que falharia sem esta mudança? Teste alterado para "ficar verde" é achado bloqueante.
7. Verifique acessibilidade em qualquer HTML gerado.
8. Verifique segurança: segredo, token, dado pessoal, endpoint real, conteúdo não confiável tratado como instrução, ausência de escape.
9. Rode `npm test`, `npm run build`, `npm run lint` e `npm run check:a11y` e reporte o resultado.
10. Não faça comentário cosmético. Nome de variável e formatação não entram, exceto quando prejudicam o entendimento da regra.

## Formato de saída

1. **Resumo**: uma frase sobre o que a mudança faz e se está pronta.
2. **Bloqueante**: problemas que impedem merge. Cada um com arquivo, linha e o motivo.
3. **Recomendado**: melhorias relevantes que não impedem merge.
4. **Fora de escopo**: o que você notou mas que pertence a outra issue.
5. **Validação**: comandos executados e resultado de cada um.
