/**
 * Garante que os 18 laboratórios estão consistentes antes do workshop.
 *
 * Para cada laboratório verifica que:
 *   - `solution/` passa em todas as verificações declaradas;
 *   - `start/` falha exatamente nas verificações que o roteiro promete que falham;
 *   - a mensagem de falha do `start/` contém o texto que o aluno vai ver;
 *   - `start/` e `solution/` são realmente diferentes;
 *   - existe README do laboratório.
 *
 * Uso:
 *   npm run verify:labs
 *   npm run verify:labs -- --lab 1/2
 *   npm run verify:labs -- --verbose
 */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { listFilesRecursive, listLabs, resolveLab, runCheck } from './lib/workshop.mjs';

const args = process.argv.slice(2);
const verbose = args.includes('--verbose');
const labFilter = args.includes('--lab') ? args[args.indexOf('--lab') + 1] : null;

const problems = [];

function fail(lab, message, detail = '') {
  problems.push({ lab: lab.id, message, detail });
}

function contentOf(dir) {
  const files = listFilesRecursive(dir).filter(file => file !== '.gerado-automaticamente');
  return files.map(file => `${file}\n${readFileSync(join(dir, file), 'utf8').replaceAll('\r\n', '\n')}`).join('\n');
}

function verifyLab(lab) {
  const esperado = lab.meta.esperado ?? {};
  const validacao = lab.meta.validacao ?? ['build', 'test', 'lint'];

  if (!existsSync(join(lab.dir, 'README.md'))) {
    fail(lab, 'README.md do laboratório não encontrado');
  }
  if (!existsSync(lab.startDir) || !existsSync(lab.solutionDir)) {
    fail(lab, 'start/ ou solution/ não existe. Rode npm run build:labs');
    return;
  }
  if (contentOf(lab.startDir) === contentOf(lab.solutionDir)) {
    fail(lab, 'start/ e solution/ têm exatamente o mesmo conteúdo');
  }

  // A solução de referência precisa estar impecável.
  for (const kind of esperado.solucaoPassa ?? validacao) {
    const result = runCheck(kind, lab.solutionDir, { silent: true });
    if (!result.ok) {
      fail(lab, `solution/ deveria passar em "${kind}" e falhou`, result.output);
    } else if (verbose) {
      console.log(`     solution ${kind}: ok`);
    }
  }

  // O estado inicial precisa falhar onde o roteiro promete.
  for (const kind of esperado.startFalha ?? []) {
    const result = runCheck(kind, lab.startDir, { silent: true });
    if (result.ok) {
      fail(lab, `start/ deveria falhar em "${kind}" e passou. O aluno não vai ver o problema.`);
      continue;
    }
    const marcador = esperado.startFalhaContem;
    if (marcador && !result.output.includes(marcador)) {
      fail(lab, `a falha de "${kind}" em start/ não menciona "${marcador}"`, result.output);
    } else if (verbose) {
      console.log(`     start ${kind}: falha esperada`);
    }
  }

  // Verificações que devem continuar verdes mesmo no estado inicial.
  for (const kind of esperado.startPassa ?? []) {
    const result = runCheck(kind, lab.startDir, { silent: true });
    if (!result.ok) {
      fail(lab, `start/ deveria passar em "${kind}" e falhou`, result.output);
    } else if (verbose) {
      console.log(`     start ${kind}: ok`);
    }
  }

  // Labs em que o defeito aparece na saída da aplicação, não em um teste.
  verifySaida(lab, lab.startDir, 'start', esperado.startSaidaContem, esperado.startSaidaNaoContem);
  verifySaida(lab, lab.solutionDir, 'solution', esperado.solucaoSaidaContem, esperado.solucaoSaidaNaoContem);
}

function verifySaida(lab, dir, label, deveConter, naoDeveConter) {
  const trechos = [deveConter, naoDeveConter].filter(Boolean);
  if (trechos.length === 0) return;

  const result = runCheck('start', dir, { silent: true });
  if (!result.ok) {
    fail(lab, `${label}/ deveria executar "npm start" sem erro para expor o sintoma`, result.output);
    return;
  }
  for (const trecho of [deveConter].filter(Boolean)) {
    if (!result.output.includes(trecho)) {
      fail(lab, `a saída de ${label}/ deveria conter "${trecho}"`, result.output);
    } else if (verbose) {
      console.log(`     ${label} saída contém "${trecho}"`);
    }
  }
  for (const trecho of [naoDeveConter].filter(Boolean)) {
    if (result.output.includes(trecho)) {
      fail(lab, `a saída de ${label}/ não deveria conter "${trecho}"`, result.output);
    } else if (verbose) {
      console.log(`     ${label} saída não contém "${trecho}"`);
    }
  }
}

function main() {
  const labs = labFilter ? [resolveLab(labFilter)] : listLabs();
  if (labs.length === 0) {
    throw new Error('Nenhum laboratório encontrado em labs-src/.');
  }

  console.log(`Verificando ${labs.length} laboratório(s). Isso executa testes de verdade e leva alguns minutos.\n`);

  for (const lab of labs) {
    const before = problems.length;
    console.log(`  ${lab.id}`);
    verifyLab(lab);
    if (problems.length === before) {
      console.log('     ok');
    }
  }

  if (problems.length === 0) {
    console.log('\nTodos os laboratórios estão consistentes.');
    return;
  }

  console.log(`\n${problems.length} problema(s) encontrado(s):\n`);
  for (const problem of problems) {
    console.log(`  ${problem.lab}: ${problem.message}`);
    if (verbose && problem.detail) {
      console.log(problem.detail.split('\n').map(line => `      ${line}`).join('\n'));
    }
  }
  if (!verbose) {
    console.log('\nRode novamente com --verbose para ver a saída completa das falhas.');
  }
  process.exitCode = 1;
}

try {
  main();
} catch (error) {
  console.error(`\nErro: ${error.message}`);
  process.exitCode = 1;
}
