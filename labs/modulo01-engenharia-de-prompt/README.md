# Módulo 1 — Engenharia de prompt

Este módulo trata de uma coisa só: **o que você coloca no pedido determina o que você recebe de volta**. O modelo não conhece o seu projeto, não executa os seus testes e não sabe o que você já descartou mentalmente.

## Laboratórios

| Lab | Foco | Tempo |
| --- | --- | --- |
| [lab1](lab1/README.md) | Um teste falhando e o alvo já apontado. Transformar `arruma isso` em um pedido com objetivo, contexto, restrições e formato. | 20 min |
| [lab2](lab2/README.md) | Dois sintomas relatados por outra pessoa, nenhum arquivo apontado, nenhum teste cobrindo. Investigar antes de corrigir. | 30 min |
| [lab3](lab3/README.md) | Um relato vago sobre importação de dados, três defeitos independentes, nenhum teste e casos de borda que você mesmo precisa definir e defender. | 40 min |

Faça na ordem. Cada laboratório é independente e tem a sua própria cópia da aplicação, então você pode parar em qualquer ponto sem prejudicar o próximo.

## O que fica de aprendizado

- Prompt sem contexto produz resposta genérica. Colar a saída do erro vale mais que adjetivos.
- Pedir **diagnóstico antes de correção** evita mudanças amplas e não pedidas.
- Restrição explícita ("menor alteração possível", "não mude a assinatura", "não adicione dependência") é o que segura a refatoração oportunista.
- Formato de saída pedido em tabela ou lista fechada força cobertura e facilita conferência.
- Um sintoma pode ter várias causas. O prompt precisa proibir explicitamente parar no primeiro achado.
- Você precisa saber a resposta correta antes de perguntar, ou não tem como avaliar o que recebeu.

## Preparação

```bash
npm run lab -- 1/1
```

Se ainda não fez o setup do repositório, veja [docs/setup.md](../../docs/setup.md).
