import { describe, expect, it } from 'vitest';
import { formatTaskLine } from '../src/cli-format.js';
import { TODAY, makeTask } from './fixtures.js';

describe('formatTaskLine', () => {
  it('formata uma tarefa crítica atrasada com tags', () => {
    const task = makeTask({
      title: 'Corrigir contraste do botão',
      priority: 'critical',
      dueDate: '2026-06-01',
      tags: ['a11y', 'ui']
    });

    expect(formatTaskLine(task, TODAY)).toBe(
      '[ ] (crítica) Corrigir contraste do botão — atrasada desde 2026-06-01 #a11y #ui'
    );
  });
});
