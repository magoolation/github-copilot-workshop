# Entregável — Plano revisado (referência)

## 1. Achados do verificador

```text
FAIL - Prazo atrasado é comunicado em texto
FAIL - Lista de tarefas usa marcação semântica
FAIL - Todo checkbox tem label associado
FAIL - Não há id duplicado na lista

3/7 verificações de acessibilidade passaram.
```

| Verificação que falhou | Impacto para a pessoa | Onde |
| --- | --- | --- |
| Prazo atrasado em texto | O atraso só existe na classe `due-late`, que vira cor no CSS. Quem não distingue vermelho não sabe que a tarefa está atrasada. Leitor de tela lê apenas a data. | `renderDueDate` |
| Marcação semântica | A lista é uma pilha de `<div>`. Leitor de tela não anuncia "lista de 3 itens" e a navegação por lista não funciona. A pessoa perde a noção de tamanho e posição. | `renderTaskList`, `renderTaskItem` |
| Checkbox sem label | O checkbox não tem nome. É anunciado como "caixa de seleção, não marcada", sem dizer de qual tarefa. Também não é possível clicar no texto para marcar. | `renderTaskItem` |
| Id duplicado | Todo checkbox usa `id="task-checkbox"`. Id repetido é HTML inválido; qualquer `label for` passaria a apontar sempre para o primeiro item. | `renderTaskItem` |

Repare que o terceiro e o quarto achado estão ligados: colocar `label for` sem antes resolver o id duplicado produziria um bug pior — todos os rótulos marcando a mesma tarefa. A ordem importa, e é isso que um plano revela.

## 2. Plano gerado (versão original)

Prompt usado:

```text
Objetivo: planejar a correção dos 4 achados de acessibilidade em src/render.ts.

Contexto: a saída de `npm run check:a11y` está abaixo. As regras de acessibilidade
do projeto estão em .github/copilot-instructions.md.

<colar a saída>

Restrições:
- Não altere nenhum arquivo agora.
- Correção mínima. Não redesenhe a estrutura de HTML além do necessário.

Formato de saída: uma lista numerada. Para cada passo: arquivo, mudança, achado que
ele resolve, e como validar. No fim, sinalize qualquer passo que dependa de outro
e qualquer coisa que vá além do mínimo.
```

Plano, como veio:

```text
1. src/render.ts / renderTaskList: trocar <div class="task-list"> por
   <ul class="task-list" aria-label="Lista de tarefas">.
2. src/render.ts / renderTaskItem: trocar <div class="task"> por <li class="task">.
3. src/render.ts / renderTaskItem: derivar o id do checkbox do id da tarefa e
   trocar o <span class="task-title"> por <label for="...">.
4. src/render.ts / renderDueDate: incluir "Atrasada desde" ou "Vence em" no texto.
5. Sugestão adicional: instalar jsdom e reescrever o verificador de acessibilidade
   para trabalhar sobre DOM real em vez de string.
6. Sugestão adicional: adicionar role="list" no <ul> para garantir compatibilidade.
7. Validação: npm run check:a11y, npm test.
```

## 3. Revisão do plano

| # | Passo do plano | Manter, ajustar ou recusar | Por quê |
| --- | --- | --- | --- |
| 1 | `<div>` → `<ul>` | Manter | Resolve o achado de semântica. |
| 2 | `<div>` → `<li>` | Manter | Idem, e `<li>` precisa estar dentro de `<ul>`, então depende do passo 1. |
| 3 | id derivado da tarefa + `label for` | **Ajustar** | O plano juntou dois achados em um passo e não disse que a ordem importa. Separei: primeiro o id único, depois o `label`. Fazer o `label` antes deixaria todos apontando para o mesmo id. |
| 4 | Texto no prazo | Manter | Resolve o achado de cor. |
| 5 | Instalar `jsdom` | **Recusar** | Dependência nova, proibida pela política do projeto sem justificativa, e não corrige nenhum achado. É reescrever a ferramenta em vez de corrigir o código. |
| 6 | `role="list"` no `<ul>` | **Recusar** | `<ul>` já tem esse papel implícito. `role` redundante é ruído, e em alguns casos atrapalha. Não corrige achado nenhum. |
| 7 | Validação | Ajustar | Faltou `npm run build`. |

Dois dos sete passos eram desnecessários e um estava na ordem errada. Nenhum deles teria sido notado revisando o diff depois — o `jsdom` apareceria como mudança de `package.json` no meio de uma alteração de HTML.

## 4. Plano final aprovado

```text
1. renderTaskList: <div class="task-list"> -> <ul class="task-list" aria-label="Lista de tarefas">
2. renderTaskItem: <div class="task"> -> <li class="task">
3. renderTaskItem: derivar o id do checkbox de task.id (id="task-<id>"), garantindo unicidade
4. renderTaskItem: trocar <span class="task-title"> por <label for="task-<id>">
5. renderDueDate: escrever "Atrasada desde <data>" ou "Vence em <data>"; sem prazo -> "Sem prazo"
6. Não instalar dependência. Não adicionar role redundante. Não mexer em outro arquivo.
7. Validar com: npm run check:a11y, npm test, npm run build
```

Critério de parada definido para o agente:

> Pare quando `npm run check:a11y` reportar 7/7, `npm test` estiver verde e `npm run build` passar. Não altere nenhum arquivo fora de `src/render.ts` e `tests/`. Se precisar mexer em outro arquivo, pare e me pergunte antes.

O critério tem três partes: **o que precisa ficar verde**, **o que você não pode tocar** e **o que fazer quando bater no limite**. Sem a terceira parte, o agente costuma contornar o limite em silêncio.

## 5. Testes

| Achado | Nome do teste que você escreveu |
| --- | --- |
| Semântica de lista | `usa lista semântica` |
| Checkbox sem label | `associa o checkbox a um label` |
| Id duplicado | `não repete o id do checkbox entre itens` |
| Prazo em texto | `escreve o estado de atraso em texto` / `escreve o prazo futuro em texto` |
| Sem prazo | `informa ausência de prazo` |

A suíte de referência está em `tests/render.test.ts` nesta pasta. Escrever esses testes a partir da saída do verificador é a parte do laboratório que garante que a correção não regride: o verificador é heurístico e roda sobre um caso; o teste fixa o comportamento.

## 6. Execução do agente

| Arquivo | Mudança | Estava no plano? |
| --- | --- | --- |
| `src/render.ts` | `renderTaskList` passou a emitir `<ul>` com `aria-label` | Sim, passo 1 |
| `src/render.ts` | `renderTaskItem` passou a emitir `<li>` | Sim, passo 2 |
| `src/render.ts` | id do checkbox derivado de `task.id` | Sim, passo 3 |
| `src/render.ts` | `<span class="task-title">` → `<label for="...">` | Sim, passo 4 |
| `src/render.ts` | `renderDueDate` com texto de estado | Sim, passo 5 |

Ele fez algo fora do plano? Sim, uma vez. Na primeira execução o agente também trocou o `aria-label` do `<ul>` por um `<h2>` fora da função, "para melhorar a estrutura do documento". Isso não estava no plano, mexia no contrato de saída da função e teria quebrado quem espera receber só a lista.

O que fiz: rejeitei essa parte do diff e reforcei a restrição no prompt. O plano é o que torna esse tipo de coisa visível — sem ele, seria só mais uma linha em um diff que "está verde".

## 7. Validação final

```bash
npm run lab:a11y  -- 3/2
npm run lab:test  -- 3/2
npm run lab:build -- 3/2
npm run lab:check -- 3/2
```

```text
7/7 verificações de acessibilidade passaram.
Test Files  7 passed (7)
      Tests  70 passed (70)
```
