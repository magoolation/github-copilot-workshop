# Módulo 2 — Engenharia de contexto

O modelo não conhece o seu projeto. Tudo o que ele "sabe" sobre as suas convenções, as suas proibições e o que já existe implementado chegou ali porque alguém colocou. Este módulo trata de **como** colocar: referência manual, instruções de repositório, instruction files com escopo e documentos normativos.

Cada laboratório tem uma consequência mensurável, não apenas uma conversa comparativa.

## Laboratórios

| Lab | Foco | Tempo |
| --- | --- | --- |
| [lab1](lab1/README.md) | Mesmo pedido, duas rodadas: sem contexto e com o contexto certo. O teste entregue cobre um caso; a convenção define seis. Ficar verde não é estar correto. | 25 min |
| [lab2](lab2/README.md) | Sair da referência manual e codificar conhecimento no repositório. Criar uma instruction file com `applyTo` e provar que ela mudou o resultado. | 35 min |
| [lab3](lab3/README.md) | Uma issue que pede o que o repositório proíbe, com critérios de aceite incompletos. Detectar, decidir, testar e comunicar. | 45 min |

Faça na ordem. Cada laboratório é independente e tem a sua própria cópia da aplicação.

## Antes de começar

Abra a pasta `work/` de cada laboratório **como projeto** no VS Code:

```bash
code labs/modulo02-engenharia-de-contexto/lab1/work
```

Isso não é detalhe de organização. Cada pasta de trabalho tem o seu próprio `.github/` e o seu próprio `AGENTS.md`, e é a partir da raiz do projeto aberto que as instruções são aplicadas. Se você abrir a raiz do repositório, metade dos laboratórios deste módulo perde o efeito.

## O que fica de aprendizado

- Contexto irrelevante não é neutro: ele dilui o que importa. Escolher o que **não** anexar é parte do trabalho.
- Teste verde não prova correção. Ele prova o que foi escrito no teste.
- Existe hierarquia de mecanismos, e ela é sobre escopo: referência no chat para o pontual, `copilot-instructions.md` para o que vale sempre, instruction file com `applyTo` para o condicional, documento em `docs/` para contrato longo que também serve para pessoas.
- Reuso do que já existe é uma questão de contexto. O modelo reimplementa o que ele não sabe que existe.
- Regra que não está no contexto não existe para o modelo — inclusive as suas políticas de segurança e de dependência.
- Quando o pedido conflita com a regra do projeto, a saída não é obedecer nem ignorar em silêncio: é decidir, testar e registrar.

## Preparação

```bash
npm run lab -- 2/1
```
