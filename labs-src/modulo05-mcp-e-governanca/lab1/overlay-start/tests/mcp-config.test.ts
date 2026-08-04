import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

/**
 * Verifica `.vscode/mcp.json` contra as regras 1 a 4 de `docs/politica-mcp.md`.
 *
 * Configuração de ferramenta é código de segurança: se pode estar errada,
 * pode ser verificada.
 */

const configUrl = new URL('../.vscode/mcp.json', import.meta.url);

interface ServerConfig {
  type?: string;
  command?: string;
  url?: string;
  args?: string[];
  env?: Record<string, string>;
  tools?: string[];
  justificativa?: string;
  aprovacao?: string;
}

const PREFIXOS_DE_ESCRITA = ['create_', 'update_', 'delete_', 'write_', 'push_', 'merge_', 'send_', 'publish_'];

function lerConfig(): Record<string, ServerConfig> {
  if (!existsSync(configUrl)) return {};
  const parsed = JSON.parse(readFileSync(configUrl, 'utf8')) as { servers?: Record<string, ServerConfig> };
  return parsed.servers ?? {};
}

function ehReferencia(valor: string): boolean {
  return /^\$\{(input|env):[^}]+\}$/.test(valor.trim());
}

function ehFerramentaDeEscrita(tool: string): boolean {
  return PREFIXOS_DE_ESCRITA.some(prefixo => tool.startsWith(prefixo));
}

const servers = lerConfig();
const entradas = Object.entries(servers);

describe('configuração MCP', () => {
  it('existe e declara pelo menos um servidor', () => {
    expect(existsSync(configUrl), '.vscode/mcp.json não encontrado').toBe(true);
    expect(entradas.length).toBeGreaterThan(0);
  });

  it.each(entradas)('regra 1 — %s não guarda segredo literal', (_nome, config) => {
    for (const [chave, valor] of Object.entries(config.env ?? {})) {
      expect(ehReferencia(valor), `env.${chave} precisa usar \${input:...} ou \${env:...}`).toBe(true);
    }
  });

  it.each(entradas)('regra 2 — %s declara allowlist explícita de ferramentas', (_nome, config) => {
    expect(Array.isArray(config.tools), 'o campo tools é obrigatório').toBe(true);
    expect(config.tools ?? []).not.toHaveLength(0);
    expect(config.tools ?? [], 'coringa "*" não é allowlist').not.toContain('*');
  });

  it.each(entradas)('regra 3 — %s justifica a própria existência', (_nome, config) => {
    expect((config.justificativa ?? '').length).toBeGreaterThanOrEqual(40);
  });

  it.each(entradas)('regra 4 — %s exige aprovação quando tem ferramenta de escrita', (_nome, config) => {
    const escrita = (config.tools ?? []).filter(ehFerramentaDeEscrita);
    if (escrita.length === 0) return;
    expect(config.aprovacao, `ferramentas de escrita: ${escrita.join(', ')}`).toBe('sempre');
  });
});
