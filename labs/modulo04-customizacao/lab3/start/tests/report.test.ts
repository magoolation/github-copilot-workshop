import { describe, expect, it } from 'vitest';
import { buildReport, formatReport } from '../src/report.js';
import { TODAY, makeTask } from './fixtures.js';

describe('buildReport', () => {
  it('retorna 0% de conclusão para lista vazia, sem NaN', () => {
    const report = buildReport([], TODAY);
    expect(report.completionRate).toBe(0);
    expect(Number.isNaN(report.completionRate)).toBe(false);
  });

  it('conta abertas, concluídas e atrasadas', () => {
    const report = buildReport(
      [
        makeTask({ completed: true }),
        makeTask({ dueDate: '2026-06-01' }),
        makeTask({ dueDate: '2026-12-01' }),
        makeTask({ dueDate: '2020-01-01', completed: true })
      ],
      TODAY
    );
    expect(report).toMatchObject({ total: 4, open: 2, completed: 2, overdue: 1, completionRate: 50 });
  });

  it('agrupa por prioridade', () => {
    const report = buildReport([makeTask({ priority: 'critical' }), makeTask({ priority: 'critical' })], TODAY);
    expect(report.byPriority).toEqual({ low: 0, medium: 0, high: 0, critical: 2 });
  });

  it('arredonda o percentual', () => {
    const report = buildReport([makeTask({ completed: true }), makeTask(), makeTask()], TODAY);
    expect(report.completionRate).toBe(33);
  });
});

describe('formatReport', () => {
  it('inclui o percentual e a distribuição por prioridade', () => {
    const texto = formatReport(buildReport([makeTask({ priority: 'high', completed: true })], TODAY));
    expect(texto).toContain('Concluídas: 1 (100%)');
    expect(texto).toContain('critical=0 high=1');
  });
});
