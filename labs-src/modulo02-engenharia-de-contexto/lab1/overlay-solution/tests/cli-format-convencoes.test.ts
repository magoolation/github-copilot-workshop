import { describe, expect, it } from 'vitest';
import { formatTaskLine } from '../src/cli-format.js';
import { TODAY, makeTask } from './fixtures.js';

/**
 * Casos que estão em `docs/convencoes-cli.md` e NÃO estavam no teste entregue
 * com o laboratório. Eles só aparecem se a convenção entrou no contexto.
 */
describe('formatTaskLine — regras que só existem na convenção', () => {
  it('marca tarefa concluída com [x]', () => {
    const task = makeTask({ title: 'Publicar changelog', priority: 'medium', completed: true });
    expect(formatTaskLine(task, TODAY)).toBe('[x] (média) Publicar changelog');
  });

  it('omite o trecho de prazo quando a tarefa não tem prazo', () => {
    const task = makeTask({ title: 'Atualizar README', priority: 'low' });
    expect(formatTaskLine(task, TODAY)).toBe('[ ] (baixa) Atualizar README');
  });

  it('usa "vence em" para prazo futuro', () => {
    const task = makeTask({ title: 'Enviar resumo', priority: 'high', dueDate: '2026-12-31' });
    expect(formatTaskLine(task, TODAY)).toBe('[ ] (alta) Enviar resumo — vence em 2026-12-31');
  });

  it('não considera atrasada uma tarefa concluída com prazo vencido', () => {
    const task = makeTask({ title: 'Publicar changelog', priority: 'medium', dueDate: '2026-05-20', completed: true });
    expect(formatTaskLine(task, TODAY)).toBe('[x] (média) Publicar changelog — vence em 2026-05-20');
  });

  it('ordena as tags alfabeticamente, independente da ordem de entrada', () => {
    const task = makeTask({ title: 'Revisar PR', priority: 'high', tags: ['ui', 'a11y', 'code-review'] });
    expect(formatTaskLine(task, TODAY)).toBe('[ ] (alta) Revisar PR #a11y #code-review #ui');
  });

  it('comunica o estado em texto, sem sequência de cor ANSI', () => {
    const escape = String.fromCharCode(27);
    const linha = formatTaskLine(makeTask({ priority: 'critical', dueDate: '2026-06-01' }), TODAY);
    expect(linha).not.toContain(escape);
    expect(linha).toMatch(/^\[[ x]\] \(crítica\) /);
  });
});
