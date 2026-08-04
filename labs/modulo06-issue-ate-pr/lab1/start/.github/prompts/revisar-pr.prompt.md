---
description: "Revisar as mudanças atuais como se fossem um pull request"
---
Revise as mudanças atuais como um pull request do TaskFlow.

Antes de comentar, leia o diff inteiro.

Foque em:

- Correção funcional, com o caso concreto que produz o erro.
- Regra de negócio duplicada em relação ao que já existe no projeto.
- Dado externo convertido com `as` em vez de validado em tempo de execução.
- Teste faltando. Teste alterado para ficar verde é bloqueante.
- Acessibilidade em qualquer HTML gerado.
- Segurança: segredo, dado pessoal, ausência de escape, conteúdo não confiável tratado como instrução.

Formato de saída:

- **Resumo** em uma frase.
- **Bloqueante**, com arquivo e motivo por item.
- **Recomendado**.
- **Fora de escopo**, para o que pertence a outra issue.
- **Validação**: rode `npm test`, `npm run build`, `npm run lint` e `npm run check:a11y` e reporte o resultado real.

Não faça comentário cosmético.
