# Entregável — Ask, Plan e Agent (referência)

## 0. Estado inicial

```text
FAIL - Botão de ícone tem nome acessível
       Use aria-label no botão ou coloque texto visível dentro dele.
FAIL - Badge de prioridade não depende apenas de cor
       Inclua o nome da prioridade como texto visível dentro do badge.
PASS - Ícone decorativo está escondido de leitores de tela
PASS - Prazo atrasado é comunicado em texto
PASS - Lista de tarefas usa marcação semântica
PASS - Todo checkbox tem label associado
PASS - Não há id duplicado na lista

5/7 verificações de acessibilidade passaram.
```

Dois testes de `tests/render.test.ts` também falham, cobrindo os mesmos dois problemas.

## 1. Ask — entender

```text
Explique os dois problemas de acessibilidade reportados em src/render.ts.
Para cada um, diga qual é o impacto concreto para quem usa leitor de tela ou não
distingue cores. Não altere nenhum arquivo.
```

O que o Ask explicou:

- O botão usa `title` em vez de `aria-label`. `title` não é nome acessível confiável: leitor de tela pode ignorar, e ele não aparece para quem navega por teclado. Como o único conteúdo do botão é um `✓` marcado com `aria-hidden="true"`, o botão fica **sem nome nenhum**. O leitor de tela anuncia apenas "botão".
- O badge de prioridade é um `<span>` vazio com uma classe de cor. Quem não distingue vermelho de amarelo não recebe informação alguma. Quem usa leitor de tela também não: não há texto para ler.

Ele **não** alterou arquivo, e é isso que se espera de Ask. O valor aqui foi a tradução do problema técnico para impacto no usuário — que é o argumento que se usa para priorizar a correção.

## 2. Plan — planejar

```text
Planeje a correção mínima dos dois problemas de acessibilidade de src/render.ts.
Não altere arquivos. Liste: arquivos afetados, mudança por arquivo, testes que
passam a ficar verdes e comandos de validação. Sinalize qualquer mudança que vá
além do mínimo necessário.
```

Plano recebido:

```text
1. src/render.ts / renderTaskButton
   Trocar title="..." por aria-label="Concluir <título>".
   Manter aria-hidden no ✓.
2. src/render.ts / renderPriorityBadge
   Importar PRIORITY_LABEL de src/types.ts e imprimir "Prioridade <rótulo>"
   dentro do span. Manter a classe badge-<priority> para o estilo.
3. Testes: os dois casos de tests/render.test.ts passam a ficar verdes.
4. Validação: npm test, npm run check:a11y, npm run build.
5. Além do mínimo: eu também renomearia renderTaskButton para
   renderCompleteTaskButton e extrairia um componente de badge genérico.
```

O plano é revisável:

- [x] Diz quais arquivos serão tocados.
- [x] Diz como validar.
- [x] Tem passo que vai além do necessário — o item 5.

O que mudei antes de executar: **recusei o item 5**. Renomear função exportada não tem nada a ver com acessibilidade, aumenta o diff da revisão e quebraria quem importa a função. O plano ganhou uma linha explícita: "não renomear nada, não extrair componente".

Foi o próprio plano que expôs o excesso, porque o prompt pediu para sinalizar o que ia além do mínimo. Em Agent direto, esse rename teria entrado no meio do diff e passado batido.

## 3. Agent — executar

```text
Implemente os itens 1 a 4 do plano. NÃO faça o item 5: não renomeie funções e não
extraia componentes. Depois de alterar, rode npm test e npm run check:a11y, e
corrija se algo falhar. Pare quando os dois estiverem verdes e me mostre o diff.
```

| Arquivo | Mudança |
| --- | --- |
| `src/render.ts` | `renderTaskButton`: `title` → `aria-label="Concluir <título>"`. |
| `src/render.ts` | `renderPriorityBadge`: passou a importar `PRIORITY_LABEL` e a imprimir `Prioridade <rótulo>` dentro do span. |

O agente pediu aprovação para rodar `npm test` e `npm run check:a11y`. Aprovei os dois.

Ele rodou os testes por conta própria, viu 7/7 no verificador de acessibilidade e parou. Parou no momento certo porque o critério de parada estava no prompt: "pare quando os dois estiverem verdes". Sem critério de parada explícito, é comum o agente seguir "melhorando" o arquivo depois do verde.

## 4. Comparação

| | Ask | Plan | Agent |
| --- | --- | --- | --- |
| Alterou arquivo? | Não | Não | Sim |
| O que você teve que revisar | Se a explicação está correta | O plano inteiro, antes de qualquer execução | O diff, os comandos executados e o momento em que ele parou |
| Risco se a resposta estiver errada | Baixo. Você aprendeu algo errado, mas nada mudou. | Baixo. Plano ruim é recusado antes de custar. | Alto. Código alterado, testes possivelmente ajustados para passar, e o diff pode ser maior do que você imagina. |
| Quando você usaria | Não entendo o problema, ou preciso do argumento para priorizar | A mudança toca mais de um arquivo, ou tem decisão de escopo a tomar | O plano já está revisado e existe critério de parada objetivo |

A lição não é "Agent é melhor". É que o Agent transfere o seu trabalho de *escrever* para *revisar*, e revisão só funciona se você souber o que esperar. Foi o Plan que produziu essa expectativa.

## 5. Validação

```bash
npm run lab:test  -- 3/1
npm run lab:a11y  -- 3/1
npm run lab:build -- 3/1
npm run lab:check -- 3/1
```

```text
7/7 verificações de acessibilidade passaram.
Test Files  7 passed (7)
      Tests  70 passed (70)
```
