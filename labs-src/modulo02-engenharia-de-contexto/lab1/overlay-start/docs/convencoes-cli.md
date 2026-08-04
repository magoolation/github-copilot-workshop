# Convenções de saída no terminal

Este documento é normativo. Toda linha de tarefa impressa no terminal segue exatamente este formato.

## Formato de uma linha de tarefa

```text
<status> (<prioridade>) <título>[ — <prazo>][ <tags>]
```

### status

- `[ ]` quando a tarefa está aberta.
- `[x]` quando a tarefa está concluída.

### prioridade

O nome da prioridade em português, em caixa baixa, entre parênteses:

| Valor interno | Texto exibido |
| --- | --- |
| `low` | `(baixa)` |
| `medium` | `(média)` |
| `high` | `(alta)` |
| `critical` | `(crítica)` |

### título

Exatamente como está na tarefa, sem truncar e sem alterar a caixa.

### prazo

O trecho de prazo só aparece quando a tarefa tem `dueDate`. Ele é precedido por um espaço, um travessão (`—`) e outro espaço.

- Tarefa **atrasada**: `atrasada desde <yyyy-mm-dd>`.
- Qualquer outro caso com prazo: `vence em <yyyy-mm-dd>`.

Uma tarefa concluída nunca é considerada atrasada, mesmo que o prazo já tenha passado.

Quando a tarefa não tem prazo, não aparece nem o travessão nem nada no lugar.

### tags

Quando a tarefa tem tags, elas vêm no fim da linha, precedidas por um espaço, **em ordem alfabética**, cada uma prefixada por `#` e separadas por um espaço.

Quando não há tags, nada é impresso.

## Exemplos completos

```text
[ ] (crítica) Corrigir contraste do botão — atrasada desde 2026-06-01 #a11y #ui
[x] (média) Publicar changelog — vence em 2026-12-31 #docs
[ ] (baixa) Atualizar README
[x] (alta) Revisar PR do time de dados #code-review
```

## Regras que valem para qualquer saída de terminal

- Nada de cor como único portador de informação. O status vem escrito, não colorido.
- Nada de emoji para transmitir estado.
- Texto em português do Brasil.
