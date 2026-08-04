# Entregável — Ask, Plan e Agent

Use o **mesmo problema** nos três modos. O objetivo é comparar níveis de autonomia, não resolver três coisas.

## 0. Estado inicial

```bash
npm run lab:test -- 3/1
npm run lab:a11y -- 3/1
```

Cole a saída do verificador de acessibilidade:

```text

```

## 1. Ask — entender

Prompt usado:

```text

```

O que o Ask explicou:

<!-- Ele identificou o impacto para a pessoa que usa leitor de tela, ou só descreveu o código? -->

Ele alterou algum arquivo? <!-- Deveria? -->

## 2. Plan — planejar

Prompt usado:

```text

```

Plano recebido (cole na íntegra):

```text

```

O plano é revisável? Responda:

- [ ] Diz quais arquivos serão tocados?
- [ ] Diz como validar?
- [ ] Tem algum passo que você discorda ou que está além do necessário?

O que você mudaria no plano antes de executar:

## 3. Agent — executar

Prompt usado:

```text

```

O que o agente alterou (arquivos e resumo por arquivo):

| Arquivo | Mudança |
| --- | --- |
|  |  |

O agente pediu aprovação para rodar algum comando? Qual?

O agente rodou os testes por conta própria? Ele parou no momento certo?

## 4. Comparação

| | Ask | Plan | Agent |
| --- | --- | --- | --- |
| Alterou arquivo? |  |  |  |
| O que você teve que revisar |  |  |  |
| Risco se a resposta estiver errada |  |  |  |
| Quando você usaria este modo |  |  |  |

## 5. Validação

```bash

```

Resultado final de `npm run lab:check -- 3/1`:

```text

```
