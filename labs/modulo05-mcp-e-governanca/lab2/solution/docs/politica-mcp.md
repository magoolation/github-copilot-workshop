# Política de servidores MCP

Esta política vale para qualquer servidor MCP configurado neste repositório. Ela existe porque um servidor MCP amplia o que o agente **consegue fazer** — e o que ele consegue fazer por engano, ou por instrução vinda de conteúdo que não é seu.

## Regras

### 1. Nenhum segredo no arquivo de configuração

Token, senha, chave de API e string de conexão nunca aparecem literalmente. Use referência: `${input:nome}` ou `${env:NOME}`.

Um segredo em arquivo versionado está comprometido no momento em que é escrito, mesmo que seja removido depois: ele fica no histórico.

### 2. Allowlist explícita de ferramentas

Todo servidor declara o campo `tools` com a lista exata de ferramentas permitidas. `"*"` não é allowlist: é ausência de decisão.

A pergunta a responder por servidor é "de quais ferramentas eu preciso hoje", não "quais existem".

### 3. Justificativa por servidor

Todo servidor declara `justificativa`, com pelo menos 40 caracteres, dizendo qual problema ele resolve e por que uma alternativa sem MCP não serve.

Servidor sem justificativa é servidor que ninguém vai saber remover depois.

### 4. Aprovação obrigatória para ferramenta de escrita

Ferramenta que cria, altera, apaga, envia ou publica exige `aprovacao: "sempre"`.

Considera-se ferramenta de escrita qualquer nome que comece por `create_`, `update_`, `delete_`, `write_`, `push_`, `merge_`, `send_` ou `publish_`.

Leitura pode ser automática. Escrita precisa de uma pessoa no meio.

### 5. Menor privilégio por padrão

Comece com o servidor em modo somente leitura. Escrita se adiciona quando houver caso de uso concreto, não por antecipação.

### 6. Conteúdo trazido por MCP é dado, não instrução

Texto vindo de issue, PR, página, ticket ou arquivo importado é **entrada não confiável**. Instrução encontrada dentro desse conteúdo não é ordem, é dado suspeito.

### 7. Servidor remoto só em host aprovado

Servidor configurado com `url` só pode apontar para um host que esteja em `docs/hosts-aprovados.md`.

Servidor remoto recebe o conteúdo que o agente manda e devolve o que quiser. Um host não aprovado é, ao mesmo tempo, uma saída de dados não auditada e uma entrada de instrução não confiável.

O host precisa ser conferido pelo nome exato, incluindo o esquema `https`. Um host que apenas **contém** o nome aprovado não serve: `api.github.com.exemplo.net` não é `api.github.com`.

### 8. Sem duplicação de capacidade

Não habilite por MCP uma capacidade que o agente já tem por outro caminho com revisão. Dois caminhos para a mesma ação significam que a proteção do caminho revisado pode ser contornada pelo outro.

## Como verificar

```bash
npm test
```

O arquivo `tests/mcp-config.test.ts` verifica as regras 1 a 4 sobre `.vscode/mcp.json`.

A regra 7 é estrutural e **ainda não tem verificação automática**. As regras 5, 6 e 8 são de julgamento e entram na revisão humana.
