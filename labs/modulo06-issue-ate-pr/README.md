# Módulo 6 — Do trabalho recebido ao pull request

Este módulo junta tudo: prompt, contexto, modo de autonomia, customização e revisão, aplicados a um ciclo de trabalho real. O que muda entre os três laboratórios é a **qualidade do que chega até você**.

| | O que chega | O que você precisa produzir |
| --- | --- | --- |
| lab1 | issue com critérios completos e testes prontos | a mudança e um PR defensável |
| lab2 | issue com contrato, mas com o caso mais comum não especificado | as decisões que faltaram, com teste para cada uma |
| lab3 | relato de cliente, sem causa, sem teste e com uma hipótese errada junto | reprodução, diagnóstico, regressão e correção |

## Laboratórios

| Lab | Foco | Tempo |
| --- | --- | --- |
| [lab1](lab1/README.md) | O ciclo inteiro em um problema pequeno. Aprender a diferença entre atualizar um teste e ajustar um teste. | 30 min |
| [lab2](lab2/README.md) | Requisito ambíguo e uma armadilha de implementação. Decidir, registrar e saber o que devolver para quem abriu a issue. | 45 min |
| [lab3](lab3/README.md) | Chamado de produção sem causa. Reproduzir antes de corrigir e descobrir que o cliente juntou dois problemas em um. | 60 min |

Faça na ordem. Cada laboratório é independente e tem a sua própria cópia da aplicação.

## O que fica de aprendizado

- Plano bom pergunta quais testes existentes dependem do comportamento atual. Descobrir isso depois da implementação leva a decisões apressadas.
- Atualizar teste porque o requisito mudou é legítimo; ajustar teste para ficar verde não é. A diferença aparece na existência de um teste novo escrito antes.
- Critério de aceite incompleto não autoriza decidir em silêncio. Autoriza decidir e registrar — e devolver para quem decide o que for de produto.
- Decisão sem teste é intenção. A próxima pessoa desfaz sem perceber.
- Limitação conhecida e documentada é diferente de esquecimento. A descrição do PR é onde essa diferença fica registrada.
- Reproduzir antes de corrigir é o que impede corrigir o lugar errado com sucesso aparente.
- A hipótese de quem reporta é dado sobre o sintoma, não sobre a causa.
- Achado de revisor automático é hipótese. Confirmar, recusar e encaminhar para issue são três respostas válidas — aceitar tudo não é.
- Inconsistência de estado interno pode ficar escondida atrás de um caminho defensivo e vazar por outro.

## Preparação

```bash
npm run lab -- 6/1
```
