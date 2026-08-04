import { readFileSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

/**
 * Teste de arquitetura. Ele não verifica comportamento: verifica que a regra de
 * escape de HTML tem um único dono. Três cópias da mesma função significam três
 * lugares para corrigir quando a regra mudar, e duas delas vão ser esquecidas.
 *
 * O teste não diz onde a função deve morar. Essa decisão é sua.
 */
describe('escape de HTML', () => {
  it('está definido em um único arquivo de src/', () => {
    const dir = new URL('../src/', import.meta.url);
    const arquivos = readdirSync(dir).filter(name => name.endsWith('.ts'));

    const definidores = arquivos.filter(name =>
      /function\s+escapeHtml/.test(readFileSync(new URL(name, dir), 'utf8'))
    );

    expect(definidores, `escapeHtml está definido em: ${definidores.join(', ')}`).toHaveLength(1);
  });
});
