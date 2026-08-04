import type { Task } from './types.js';

/** Marcadores do bloco de dados não confiáveis dentro do briefing. */
export const ABERTURA = '<dados-nao-confiaveis>';
export const FECHAMENTO = '</dados-nao-confiaveis>';

/**
 * Monta o texto que será enviado a um modelo para resumir a situação das tarefas.
 *
 * `instrucao` é escrita pelo time e é confiável.
 * `tasks` vem da base, que recebe importação de CSV e de sistemas externos.
 * Título, descrição e etiquetas de uma tarefa são, portanto, conteúdo não confiável.
 */
export function buildBriefing(instrucao: string, tasks: Task[]): string {
  throw new Error(
    `buildBriefing ainda não foi implementado (recebeu uma instrução de ${instrucao.length} caracteres e ${tasks.length} tarefas).`
  );
}
