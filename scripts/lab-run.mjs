/**
 * Roda uma verificação na área de trabalho de um laboratório.
 *
 *   npm run lab:test  -- 1/2
 *   npm run lab:check -- 1/2
 *   npm run lab:test  -- 1/2 --solution    (roda contra a solução de referência)
 *   npm run lab:test  -- 1/2 --start       (roda contra o estado inicial)
 */
import { existsSync } from 'node:fs';
import { relative } from 'node:path';
import { CHECK_KINDS, ROOT, resolveLab, runCheck } from './lib/workshop.mjs';

const [kindArg, ...rest] = process.argv.slice(2);
const useSolution = rest.includes('--solution');
const useStart = rest.includes('--start');
const query = rest.find(arg => !arg.startsWith('-'));

function targetFor(lab) {
  if (useSolution) return { dir: lab.solutionDir, label: 'solution' };
  if (useStart) return { dir: lab.startDir, label: 'start' };
  return { dir: lab.workDir, label: 'work' };
}

function main() {
  if (!kindArg) {
    throw new Error(`Informe a verificação: ${CHECK_KINDS.join(', ')}, check`);
  }

  const lab = resolveLab(query);
  const target = targetFor(lab);

  if (!existsSync(target.dir)) {
    if (target.label === 'work') {
      throw new Error(`Você ainda não preparou este laboratório.\nRode: npm run lab -- ${query ?? lab.id}`);
    }
    throw new Error(`Pasta ${target.label}/ não existe para ${lab.id}. Rode: npm run build:labs`);
  }

  const kinds = kindArg === 'check' ? (lab.meta.validacao ?? ['build', 'test', 'lint']) : [kindArg];
  const relativeTarget = relative(ROOT, target.dir).replaceAll('\\', '/');

  const failures = [];
  for (const kind of kinds) {
    console.log(`\n=== ${kind} em ${relativeTarget} ===`);
    const result = runCheck(kind, target.dir);
    if (!result.ok) failures.push(kind);
  }

  if (kinds.length > 1) {
    console.log(`\n=== resumo (${relativeTarget}) ===`);
    for (const kind of kinds) {
      console.log(`  ${failures.includes(kind) ? 'FALHOU ' : 'passou '} ${kind}`);
    }
  }

  if (failures.length > 0) {
    process.exitCode = 1;
  }
}

try {
  main();
} catch (error) {
  console.error(`\nErro: ${error.message}`);
  process.exitCode = 1;
}
