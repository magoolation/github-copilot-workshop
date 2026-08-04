# Módulo 5 — MCP e governança

MCP amplia o que o agente **consegue fazer**. Governança é decidir, com registro, o que ele consegue fazer por engano ou por instrução vinda de conteúdo que não é seu.

Este módulo trata configuração de segurança como código: existe uma política escrita, e boa parte dela é verificada por teste. A outra parte não é — e descobrir onde termina a verificação automática é metade do aprendizado.

> **Nenhum laboratório deste módulo exige servidor MCP instalado, credencial ou acesso à rede.** Tudo roda local, sobre arquivos de configuração e código. Se a política da sua organização permitir e sobrar tempo, dá para conectar um servidor real depois — mas o exercício está completo sem isso.

## Laboratórios

| Lab | Foco | Tempo |
| --- | --- | --- |
| [lab1](lab1/README.md) | Revisar uma configuração com quatro violações e traduzir cada uma em risco concreto. Descobrir por que remover um segredo do arquivo não resolve nada. | 25 min |
| [lab2](lab2/README.md) | Quatro servidores, oito regras de política e um teste que cobre quatro delas. Escrever a verificação que falta e avaliar a cadeia entre servidores. | 35 min |
| [lab3](lab3/README.md) | Implementar a separação entre dado e instrução em um prompt montado por código, e registrar a decisão com os limites dela. | 50 min |

Faça na ordem. Cada laboratório é independente e tem a sua própria cópia da aplicação, mas o lab 3 fecha a cadeia que os labs 1 e 2 abriram.

## O que fica de aprendizado

- Risco se descreve pelo que alguém consegue fazer, não pelo adjetivo "inseguro".
- Segredo em arquivo versionado está comprometido no instante em que é escrito. Remover não desfaz; revogar desfaz.
- `"*"` não é allowlist. É ausência de decisão.
- A violação mais fácil de ver não é a mais grave. Aprovação desligada parece configuração de conveniência.
- O conjunto de regras verificadas é confundido com o conjunto de regras existentes. Conte as duas listas.
- Comparação de host por substring aprova exatamente o ataque que a regra existia para impedir.
- Risco não mora em um servidor: mora na cadeia. Conteúdo entra por um servidor de leitura e vira ação em outro.
- Injeção de prompt só vira incidente quando existe ação no fim da cadeia. É por isso que allowlist somente leitura vale mais que qualquer filtro de texto.
- Defesa semântica ("este texto é malicioso?") não tem resposta confiável. Defesa estrutural ("este texto consegue deixar de ser dado?") tem, e é testável.
- Um documento de decisão que só lista benefícios não é um documento de decisão.

## Preparação

```bash
npm run lab -- 5/1
```
