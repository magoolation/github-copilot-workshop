import { describe, expect, it } from 'vitest';
import { CSV_HEADER, exportTasksToCsv, importTasksFromCsv, parseCsvLine } from '../src/csv.js';
import { makeTask } from './fixtures.js';

const header = CSV_HEADER.join(',');

function csv(...rows: string[]): string {
  return [header, ...rows].join('\n');
}

describe('parseCsvLine', () => {
  it('separa campos simples', () => {
    expect(parseCsvLine('a,b,c')).toEqual(['a', 'b', 'c']);
  });

  it('trata vírgula dentro de aspas como conteúdo', () => {
    expect(parseCsvLine('Revisar PR,"a11y,ui"')).toEqual(['Revisar PR', 'a11y,ui']);
  });

  it('trata aspas duplicadas como aspas literal', () => {
    expect(parseCsvLine('"Corrigir ""contraste"" do botão",high')).toEqual(['Corrigir "contraste" do botão', 'high']);
  });

  it('preserva campo vazio', () => {
    expect(parseCsvLine('a,,c')).toEqual(['a', '', 'c']);
  });
});

describe('importTasksFromCsv', () => {
  it('importa linha válida', () => {
    const result = importTasksFromCsv(csv('Revisar PR,high,2026-06-20,code-review,none'));
    expect(result.issues).toEqual([]);
    expect(result.tasks[0]).toMatchObject({ title: 'Revisar PR', priority: 'high', dueDate: '2026-06-20' });
  });

  it('importa múltiplas tags entre aspas', () => {
    const result = importTasksFromCsv(csv('Corrigir contraste,critical,,"a11y,ui",none'));
    expect(result.issues).toEqual([]);
    expect(result.tasks[0]?.tags).toEqual(['a11y', 'ui']);
  });

  it('reporta prioridade inválida e não importa a linha', () => {
    const result = importTasksFromCsv(csv('Tarefa,urgentissima,,,none'));
    expect(result.tasks).toHaveLength(0);
    expect(result.issues[0]).toMatchObject({ line: 2 });
    expect(result.issues[0]?.message).toContain('Prioridade inválida');
  });

  it('reporta título vazio', () => {
    const result = importTasksFromCsv(csv(',high,,,none'));
    expect(result.issues[0]?.message).toContain('Título obrigatório');
  });

  it('reporta número de colunas inesperado', () => {
    const result = importTasksFromCsv(csv('Tarefa,high'));
    expect(result.issues[0]?.message).toContain('colunas');
  });

  it('reporta cabeçalho inesperado', () => {
    const result = importTasksFromCsv(['titulo,prioridade', 'Tarefa,high'].join('\n'));
    expect(result.issues[0]).toMatchObject({ line: 1 });
  });

  it('assume recorrência none quando a coluna está vazia', () => {
    const result = importTasksFromCsv(csv('Tarefa,low,,,'));
    expect(result.tasks[0]?.recurrence).toBe('none');
  });

  it('ignora linhas em branco', () => {
    const result = importTasksFromCsv([header, '', 'Tarefa,low,,,none', ''].join('\n'));
    expect(result.tasks).toHaveLength(1);
    expect(result.issues).toEqual([]);
  });
});

describe('exportTasksToCsv', () => {
  it('protege com aspas os campos que contêm vírgula', () => {
    const linha = exportTasksToCsv([makeTask({ title: 'Revisar, com calma', tags: ['a11y', 'ui'] })]).split('\n')[1];
    expect(linha).toContain('"Revisar, com calma"');
    expect(linha).toContain('"a11y,ui"');
  });

  it('faz ida e volta preservando título e tags', () => {
    const original = makeTask({ title: 'Corrigir "contraste", urgente', priority: 'high', tags: ['a11y', 'ui'] });
    const roundTrip = importTasksFromCsv(exportTasksToCsv([original]));
    expect(roundTrip.issues).toEqual([]);
    expect(roundTrip.tasks[0]).toMatchObject({ title: original.title, tags: original.tags });
  });
});
