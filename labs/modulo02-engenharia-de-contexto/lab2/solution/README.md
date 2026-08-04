# TaskFlow

Aplicação de linha de comando para gerenciar tarefas. É pequena de propósito: existe para servir de campo de prática nos laboratórios do workshop.

## Módulos

| Arquivo | Responsabilidade |
| --- | --- |
| `src/types.ts` | Tipos do domínio, pesos de prioridade e validadores de tipo. |
| `src/task.ts` | Regras de uma tarefa: criação, ordenação, atraso, tags e resumo. |
| `src/recurrence.ts` | Aritmética de datas e cálculo do próximo vencimento de tarefas recorrentes. |
| `src/query.ts` | Consulta composta: filtro por texto/tag/prioridade/status, ordenação e paginação. |
| `src/store.ts` | Repositório em memória com índice invertido por tag. |
| `src/csv.ts` | Importação e exportação de tarefas em CSV. |
| `src/render.ts` | Geração do HTML da lista de tarefas. |
| `src/report.ts` | Relatório consolidado e sua formatação em texto. |
| `src/index.ts` | Demonstração que amarra os módulos. |

## Comandos

```bash
npm test            # testes com Vitest
npm run build       # verificação de tipos com tsc --noEmit
npm run lint        # ESLint
npm run check:a11y  # verificador de acessibilidade do HTML gerado
npm start           # executa a demonstração
npm run check       # tudo acima em sequência
```

## Convenções

- TypeScript estrito. Sem `any`.
- Tipos explícitos em tudo que é exportado.
- Datas trafegam como texto no formato ISO `yyyy-mm-dd`.
- Comparação de tags e busca textual são insensíveis a caixa e a acento.
- Toda regra de negócio tem teste unitário correspondente.
- HTML gerado precisa ter nome acessível em controles e nunca depender apenas de cor.
- Mensagens voltadas ao usuário são em português do Brasil.
