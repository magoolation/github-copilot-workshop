# Módulo 3 — Ask, Plan e Agent

Autonomia não é uma escala de "pior para melhor". Cada modo transfere um trabalho diferente para você: Ask transfere entendimento, Plan transfere decisão, Agent transfere revisão. Escolher errado custa — e o custo do Agent é o mais fácil de subestimar, porque ele parece que economizou tempo.

Todos os laboratórios deste módulo usam acessibilidade e geração de HTML como campo de prática, com um verificador que roda de verdade.

## Laboratórios

| Lab | Foco | Tempo |
| --- | --- | --- |
| [lab1](lab1/README.md) | O mesmo problema nos três modos, para sentir a diferença. Dois achados de acessibilidade, um arquivo. | 25 min |
| [lab2](lab2/README.md) | O plano como artefato de revisão: recusar passos, descobrir que a ordem importa, definir critério de parada e escrever os testes que faltam. | 35 min |
| [lab3](lab3/README.md) | Refatoração atravessando quatro arquivos com o agente em loop. Manter escopo, revisar o diff inteiro e reverter o excesso. | 50 min |

Faça na ordem. Cada laboratório é independente e tem a sua própria cópia da aplicação.

## O que fica de aprendizado

- Ask não altera arquivo, e é o modo certo quando você ainda não sabe explicar o problema para outra pessoa.
- Plano vago não é plano: se você não consegue discordar de um item específico, peça mais detalhe.
- Um bom plano revela o que a execução direta esconde — dependência entre passos, ordem correta e passos desnecessários.
- Critério de parada tem três partes: o que fica verde, o que é proibido tocar, e o que fazer ao bater em um limite. Sem a terceira, o agente contorna em silêncio.
- "Quando os testes passarem" é critério de parada perigoso: o agente pode alterar o teste. Aconteceu na referência do lab3.
- Agente otimiza para o sinal que você deu. Se o sinal é o verde, ele vai atrás do verde, não da correção.
- Revisão de diff é a atividade principal em agent mode. Os problemas mais graves da referência não foram pegos por nenhum teste.

## Preparação

```bash
npm run lab -- 3/1
```
