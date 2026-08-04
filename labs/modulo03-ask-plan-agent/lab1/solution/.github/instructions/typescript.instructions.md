---
applyTo: "**/*.ts"
---
# Instruções TypeScript

- Use tipos explícitos em tudo que é exportado.
- Evite `any` e evite `as` para silenciar o compilador.
- Prefira funções pequenas e puras. Efeito colateral fica em `src/index.ts`.
- Não use mutação de parâmetros. Retorne novos valores.
- Respeite `noUncheckedIndexedAccess`: acesso por índice pode ser `undefined`.
- Se uma função tem regra de negócio, ela tem teste unitário.
