import { describe, expect, it } from 'vitest';
import { addDays, addMonths, daysInMonth, nextDueDate, parseIsoDate } from '../src/recurrence.js';

describe('nextDueDate', () => {
  it('avança um dia na recorrência diária', () => {
    expect(nextDueDate('2026-06-15', 'daily')).toBe('2026-06-16');
  });

  it('avança sete dias na recorrência semanal', () => {
    expect(nextDueDate('2026-06-15', 'weekly')).toBe('2026-06-22');
  });

  it('avança um mês na recorrência mensal', () => {
    expect(nextDueDate('2026-06-15', 'monthly')).toBe('2026-07-15');
  });

  it('ancora no último dia do mês quando o dia não existe no mês seguinte', () => {
    expect(nextDueDate('2026-01-31', 'monthly')).toBe('2026-02-28');
  });

  it('respeita ano bissexto ao ancorar no fim do mês', () => {
    expect(nextDueDate('2028-01-31', 'monthly')).toBe('2028-02-29');
  });

  it('retorna undefined para tarefa não recorrente', () => {
    expect(nextDueDate('2026-06-15', 'none')).toBeUndefined();
  });
});

describe('aritmética de datas', () => {
  it('atravessa a virada de ano', () => {
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01');
  });

  it('aceita deslocamento negativo de meses', () => {
    expect(addMonths('2026-03-31', -1)).toBe('2026-02-28');
  });

  it('conta os dias de fevereiro em ano bissexto', () => {
    expect(daysInMonth(2028, 2)).toBe(29);
  });

  it('rejeita data fora do calendário', () => {
    expect(() => parseIsoDate('2026-02-30')).toThrow();
  });

  it('rejeita formato inválido', () => {
    expect(() => parseIsoDate('15/06/2026')).toThrow();
  });
});
