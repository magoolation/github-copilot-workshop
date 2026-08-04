import type { RecurrencePattern } from './types.js';

export interface DateParts {
  year: number;
  month: number;
  day: number;
}

const ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})$/;

export function parseIsoDate(value: string): DateParts {
  const match = ISO_DATE.exec(value);
  if (!match) {
    throw new Error(`Data inválida: "${value}". Use o formato yyyy-mm-dd.`);
  }
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12 || day < 1 || day > daysInMonth(year, month)) {
    throw new Error(`Data inexistente no calendário: "${value}".`);
  }
  return { year, month, day };
}

export function formatIsoDate(parts: DateParts): string {
  const year = String(parts.year).padStart(4, '0');
  const month = String(parts.month).padStart(2, '0');
  const day = String(parts.day).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function daysInMonth(year: number, month: number): number {
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

export function addDays(value: string, amount: number): string {
  const { year, month, day } = parseIsoDate(value);
  const shifted = new Date(Date.UTC(year, month - 1, day + amount));
  return formatIsoDate({
    year: shifted.getUTCFullYear(),
    month: shifted.getUTCMonth() + 1,
    day: shifted.getUTCDate()
  });
}

/** Avança um mês preservando o dia quando possível e ancorando no último dia do mês quando não. */
export function addMonths(value: string, amount: number): string {
  const { year, month, day } = parseIsoDate(value);
  const totalMonths = year * 12 + (month - 1) + amount;
  const targetYear = Math.floor(totalMonths / 12);
  const targetMonth = (totalMonths % 12) + 1;
  const targetDay = Math.min(day, daysInMonth(targetYear, targetMonth));
  return formatIsoDate({ year: targetYear, month: targetMonth, day: targetDay });
}

/**
 * Calcula o próximo vencimento de uma tarefa recorrente.
 * Retorna `undefined` quando a tarefa não é recorrente.
 */
export function nextDueDate(dueDate: string, pattern: RecurrencePattern): string | undefined {
  switch (pattern) {
    case 'daily':
      return addDays(dueDate, 1);
    case 'weekly':
      return addDays(dueDate, 7);
    case 'monthly':
      return addMonths(dueDate, 1);
    case 'none':
      return undefined;
  }
}
