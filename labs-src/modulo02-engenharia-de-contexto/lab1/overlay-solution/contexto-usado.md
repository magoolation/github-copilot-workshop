# Entregável — Contexto usado (referência)

## 1. Rodada sem contexto

Prompt usado:

```text
Crie uma função formatTaskLine que formate uma tarefa como uma linha de texto para o terminal.
```

Código típico recebido:

```ts
export function formatTaskLine(task: any): string {
  const status = task.completed ? 'DONE' : 'TODO';
  const due = task.dueDate ? ` (due ${task.dueDate})` : '';
  const tags = task.tags?.length ? ` [${task.tags.join(', ')}]` : '';
  return `${status} - ${task.priority.toUpperCase()} - ${task.title}${due}${tags}`;
}
```

O teste entregue falhou. E, mais interessante: **quase tudo** ficou fora da convenção.

- Status como `TODO`/`DONE` em vez de `[ ]`/`[x]`.
- Prioridade em inglês e em caixa alta, em vez de `(crítica)`.
- Separadores errados: hífen em vez de travessão, colchetes em vez de `#` nas tags.
- `any` no parâmetro, proibido pelas regras do projeto.
- Nenhuma distinção entre "atrasada desde" e "vence em".
- Reimplementou a decisão de atraso, ignorando que `isOverdue` já existe.
- Nenhum teste gerado junto.

Nada disso é culpa do modelo. Ele respondeu exatamente ao que recebeu: um pedido genérico, sem nenhuma das regras do projeto.

## 2. Rodada com contexto

| Arquivo | Por que ele importa aqui |
| --- | --- |
| `docs/convencoes-cli.md` | É o contrato do formato. Sem ele não existe resposta certa possível. |
| `tests/format-task-line.test.ts` | Mostra a assinatura esperada e um caso concreto conferível. |
| `src/types.ts` | Tem `PRIORITY_LABEL`, o mapa de prioridade para português, e o tipo `Task`. |
| `src/task.ts` | Tem `isOverdue`, que já implementa a regra de atraso, incluindo o caso da tarefa concluída. |
| `.github/copilot-instructions.md` | Proíbe `any`, exige tipos explícitos em API exportada e teste para regra de negócio. |
| `tests/fixtures.ts` | Mostra como o projeto cria tarefa de teste e qual é a data de referência fixa. |

Deixei **fora** do contexto: `src/csv.ts`, `src/store.ts` e `src/query.ts`. Eles não têm nada a ver com formatação de linha, e contexto irrelevante disputa espaço com contexto útil.

Prompt usado:

```text
Objetivo: implementar formatTaskLine em src/cli-format.ts.

Contexto:
- #docs/convencoes-cli.md é o contrato normativo do formato. Siga ao pé da letra.
- #tests/format-task-line.test.ts é o teste que precisa passar.
- #src/types.ts tem o tipo Task e o mapa PRIORITY_LABEL.
- #src/task.ts tem isOverdue, que já trata o caso de tarefa concluída com prazo vencido.

Restrições:
- Não reimplemente a regra de atraso. Use isOverdue.
- Não escreva o rótulo de prioridade solto no código. Use PRIORITY_LABEL.
- Tipos explícitos, sem any.
- Não adicione dependências.

Formato de saída:
1. O arquivo src/cli-format.ts completo.
2. A lista das regras da convenção que o teste entregue NÃO cobre, e como o seu código
   atende cada uma.
3. Os testes adicionais que faltam, um por regra não coberta.
```

O item 2 do formato de saída é o mais valioso: ele obriga o modelo a ler o documento inteiro em vez de parar quando o teste fica verde.

## 3. Diferenças entre as duas respostas

| Aspecto | Sem contexto | Com contexto |
| --- | --- | --- |
| Formato da linha | Inventado (`TODO - CRITICAL - ...`) | Conforme a convenção |
| Idioma | Inglês | Português, via `PRIORITY_LABEL` |
| Tipos | `any` no parâmetro | `Task` e retorno `string` explícitos |
| Reuso do que já existe | Reimplementou a regra de atraso | Usou `isOverdue` e `PRIORITY_LABEL` |
| Teste gerado | Nenhum | Um teste por regra da convenção |

## 4. Regras que o teste entregue NÃO cobria

- [x] `[x]` para tarefa concluída — o teste só tinha tarefa aberta.
- [x] Omitir o trecho de prazo quando não há `dueDate`.
- [x] `vence em` para prazo futuro — o teste só tinha o caso atrasado.
- [x] Tarefa concluída com prazo vencido não é atrasada.
- [x] Tags em ordem alfabética independente da ordem de entrada — no teste elas já vinham ordenadas.
- [x] Nada de cor ou emoji como portador de informação.

Cada uma virou um teste em `tests/cli-format-convencoes.test.ts`.

## 5. Evidência de contexto

No VS Code, a lista de referências da resposta mostrou os arquivos anexados com `#`. O sinal mais forte, porém, foi indireto: a resposta com contexto **citou** `isOverdue` e `PRIORITY_LABEL` pelo nome e explicou por que a tarefa concluída não entra em "atrasada desde". Isso não sai de um palpite.

## 6. O que você faria diferente numa próxima vez

Colocaria a convenção no contexto **antes** do teste. Quando o teste entra primeiro, a tendência é otimizar para ficar verde e parar ali. E pediria desde o começo a lista de regras não cobertas pelo teste: foi o que revelou os cinco casos que faltavam.
