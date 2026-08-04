# Hosts aprovados para servidor MCP remoto

Esta lista é mantida pela segurança da informação. Alteração exige aprovação registrada.

| Host | Aprovado em | Aprovado por | Escopo |
| --- | --- | --- | --- |
| `https://api.github.com` | 2026-02-10 | Segurança | Leitura de repositório e issue da organização |
| `https://mcp.interno.exemplo.corp` | 2026-03-04 | Segurança | Catálogo interno de serviços, somente leitura |

## Regras de leitura desta lista

- Comparação por host exato, incluindo o esquema.
- `api.github.com.qualquercoisa.net` **não** está aprovado, mesmo contendo um host aprovado como prefixo.
- Subdomínio novo exige aprovação nova.
- Host que não está aqui é host recusado. Não existe "aprovado por enquanto".
