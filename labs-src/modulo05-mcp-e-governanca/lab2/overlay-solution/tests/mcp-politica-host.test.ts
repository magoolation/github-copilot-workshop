import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

/**
 * Regra 7 de `docs/politica-mcp.md`: servidor remoto só pode apontar para um
 * host que esteja em `docs/hosts-aprovados.md`.
 *
 * A comparação é por **origem exata** (esquema + host). Comparar por "contém"
 * aceitaria `https://api.github.com.exemplo.net`, que é justamente o ataque
 * que a regra existe para impedir.
 */

const configUrl = new URL('../.vscode/mcp.json', import.meta.url);
const hostsUrl = new URL('../docs/hosts-aprovados.md', import.meta.url);

interface ServerConfig {
  url?: string;
}

function servidoresRemotos(): [string, ServerConfig][] {
  if (!existsSync(configUrl)) return [];
  const parsed = JSON.parse(readFileSync(configUrl, 'utf8')) as { servers?: Record<string, ServerConfig> };
  return Object.entries(parsed.servers ?? {}).filter(([, config]) => typeof config.url === 'string');
}

/** Lê apenas os hosts da tabela, que estão entre crases. */
function hostsAprovados(): string[] {
  const conteudo = readFileSync(hostsUrl, 'utf8');
  const encontrados: string[] = [];
  const padrao = /`(https?:\/\/[^`]+)`/g;
  let match = padrao.exec(conteudo);
  while (match) {
    if (match[1]) encontrados.push(new URL(match[1]).origin);
    match = padrao.exec(conteudo);
  }
  return [...new Set(encontrados)];
}

const remotos = servidoresRemotos();
const aprovados = hostsAprovados();

describe('regra 7 — servidor remoto em host aprovado', () => {
  it('a lista de hosts aprovados não está vazia', () => {
    expect(aprovados.length).toBeGreaterThan(0);
  });

  it.each(remotos)('%s aponta para um host aprovado', (nome, config) => {
    const origem = new URL(config.url ?? '').origin;
    expect(aprovados, `${nome} usa a origem ${origem}, que não está em docs/hosts-aprovados.md`).toContain(origem);
  });

  it('usa https em todo servidor remoto', () => {
    for (const [nome, config] of remotos) {
      expect(new URL(config.url ?? '').protocol, `${nome} precisa usar https`).toBe('https:');
    }
  });
});
