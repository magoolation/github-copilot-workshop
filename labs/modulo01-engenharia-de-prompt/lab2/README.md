# Lab 2 — Do sintoma reportado ao diagnóstico verificável

**Objetivo:** escrever prompts que investigam a partir de um sintoma, quando ninguém te disse qual arquivo está errado — e não parar no primeiro achado.

**Tempo sugerido:** 30 minutos

## Preparação

```bash
npm run lab -- 1/2
code labs/modulo01-engenharia-de-prompt/lab2/work
```

Para recomeçar do zero: `npm run lab -- 1/2 --reset`

## Cenário

Chegou esta mensagem no canal de suporte:

> O painel de tarefas está mostrando número errado. O time reclamou de duas coisas:
>
> 1. Ele diz que temos 2 tarefas atrasadas, mas uma delas foi entregue semana passada. A pessoa concluiu, e continua aparecendo como atrasada.
> 2. Quando a gente filtra por uma etiqueta que não tem tarefa nenhuma, o percentual de conclusão aparece como `NaN%`. Fica feio no relatório que vai para a diretoria.
>
> Não sei se é o mesmo problema ou dois problemas. Consegue olhar?

Reproduza:

```bash
npm run lab:start -- 1/2
```

Compare a saída com o que o relatório deveria dizer. A data de referência da execução é **2026-06-15**, fixa no código.

Repare que `npm run lab:test -- 1/2` está **verde**. Os testes existentes não cobrem nenhum dos dois sintomas. Isso é parte do problema.

## Passos

1. Reproduza e escreva, com suas palavras, qual o valor correto de cada número errado. Você precisa saber a resposta antes de perguntar.
2. Escreva um prompt de investigação. Ele precisa ter objetivo, contexto (incluindo a saída e a data de referência), restrições e formato de saída. **Não** diga qual arquivo você suspeita.
3. Inclua no prompt uma restrição que force o modelo a não parar no primeiro achado, e outra que o obrigue a dizer se as causas são a mesma ou diferentes.
4. Antes de corrigir, escreva os testes que provam os dois problemas. Eles precisam falhar.
5. Corrija.
6. Rode tudo de novo, inclusive `lab:start`, e confirme que os números agora fecham.

## O que você deve entregar

Preencha `diagnostico.md`, que já está na sua pasta de trabalho.

## Critérios de aceite

- [ ] Existem testes novos que falhavam antes da correção e passam depois — um para cada sintoma.
- [ ] `npm run lab:check -- 1/2` passa.
- [ ] `npm run lab:start -- 1/2` não mostra mais `NaN` e mostra `Atrasadas: 1`.
- [ ] A regra de "o que é uma tarefa atrasada" não está escrita em dois lugares diferentes do código.
- [ ] Nenhuma assinatura pública mudou.
- [ ] `diagnostico.md` responde explicitamente se os dois sintomas têm a mesma causa.

## Validação

```bash
npm run lab:check -- 1/2
```

## Se travar

<details>
<summary>Não sei por onde começar a investigar</summary>

Comece pelo dado, não pelo código. Escreva a tabela "sintoma / valor observado / valor correto". Um prompt que já contém o valor correto esperado é muito mais fácil de responder — e muito mais fácil de conferir.

</details>

<details>
<summary>O Copilot resolveu um sintoma e ignorou o outro</summary>

Foi o prompt que permitiu isso. Adicione: "não pare no primeiro defeito", "diga se as duas causas são a mesma" e um formato de saída em tabela com uma linha por sintoma. Formato de saída em lista fechada é uma das formas mais baratas de forçar cobertura.

</details>

<details>
<summary>Corrigi o `NaN` mas não sei o que fazer com a tarefa concluída</summary>

Pergunte a si mesmo se a regra "tarefa concluída não está atrasada" já existe em algum lugar do projeto. Se existe e o relatório não a usa, o defeito não é aritmético: é duplicação de regra de negócio. A correção certa remove a duplicação em vez de consertar a cópia.

</details>

<details>
<summary>Meus testes passam mas o relatório continua errado</summary>

Verifique se o seu teste usa uma data de referência fixa. Um teste que usa `new Date()` de verdade passa hoje e falha em janeiro. Use o `TODAY` de `tests/fixtures.ts`.

</details>

## Conferir com a referência

```bash
npm run lab:diff -- 1/2
```

## Se sobrar tempo

Peça ao Copilot para revisar `src/report.ts` procurando **outras** regras de negócio duplicadas em relação a `src/task.ts`. Depois avalie criticamente: o que ele apontou é duplicação real ou é só código parecido?
