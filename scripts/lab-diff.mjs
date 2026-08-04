/**
 * Compara o seu trabalho com a solução de referência.
 *
 *   npm run lab:diff -- 1/2            compara work/ com solution/
 *   npm run lab:diff -- 1/2 --start    compara start/ com solution/ (visão do instrutor)
 *
 * A solução é uma referência, não a única resposta certa. Diferença não é erro.
 */
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { GENERATED_MARKER, ROOT, listFilesRecursive, resolveLab } from './lib/workshop.mjs';

const args = process.argv.slice(2);
const fromStart = args.includes('--start');
const query = args.find(arg => !arg.startsWith('-'));

const IGNORED = new Set([GENERATED_MARKER, 'package-lock.json']);

function toPosix(path) {
  return path.replaceAll('\\', '/');
}

function collect(dir) {
  return listFilesRecursive(dir).filter(file => !IGNORED.has(file) && !file.includes('node_modules/'));
}

function sameContent(a, b) {
  return readFileSync(a, 'utf8').replaceAll('\r\n', '\n') === readFileSync(b, 'utf8').replaceAll('\r\n', '\n');
}

function gitDiff(leftPath, rightPath) {
  const result = spawnSync('git', ['--no-pager', 'diff', '--no-index', '--no-color', '--', leftPath, rightPath], {
    encoding: 'utf8'
  });
  if (result.error) return null;
  return result.stdout ?? '';
}

function main() {
  const lab = resolveLab(query);
  const leftDir = fromStart ? lab.startDir : lab.workDir;
  const leftLabel = fromStart ? 'start' : 'work';

  if (!existsSync(leftDir)) {
    throw new Error(
      leftLabel === 'work'
        ? `Você ainda não preparou este laboratório.\nRode: npm run lab -- ${query ?? lab.id}`
        : `Pasta start/ não existe. Rode: npm run build:labs`
    );
  }
  if (!existsSync(lab.solutionDir)) {
    throw new Error('Pasta solution/ não existe. Rode: npm run build:labs');
  }

  const leftFiles = collect(leftDir);
  const rightFiles = collect(lab.solutionDir);

  const onlyLeft = leftFiles.filter(file => !rightFiles.includes(file));
  const onlyRight = rightFiles.filter(file => !leftFiles.includes(file));
  const shared = leftFiles.filter(file => rightFiles.includes(file));
  const changed = shared.filter(file => !sameContent(join(leftDir, file), join(lab.solutionDir, file)));

  console.log(`\nComparando ${leftLabel}/ com solution/ em ${lab.id}\n`);

  if (onlyLeft.length === 0 && onlyRight.length === 0 && changed.length === 0) {
    console.log('Conteúdo idêntico à solução de referência.');
    return;
  }

  if (onlyLeft.length > 0) {
    console.log(`Só existe em ${leftLabel}/:`);
    for (const file of onlyLeft) console.log(`  + ${file}`);
    console.log('');
  }
  if (onlyRight.length > 0) {
    console.log('Só existe em solution/:');
    for (const file of onlyRight) console.log(`  - ${file}`);
    console.log('');
  }
  if (changed.length > 0) {
    console.log('Conteúdo diferente:');
    for (const file of changed) console.log(`  ~ ${file}`);
    console.log('');
  }

  // Só arquivos presentes nos dois lados rendem diff útil.
  let printedDiff = false;
  for (const file of changed) {
    const leftPath = join(leftDir, file);
    const rightPath = join(lab.solutionDir, file);
    const output = gitDiff(toPosix(relative(ROOT, leftPath)), toPosix(relative(ROOT, rightPath)));
    if (output === null) break;
    if (output.trim().length > 0) {
      printedDiff = true;
      console.log(output);
    }
  }

  if (!printedDiff) {
    console.log('Para ver o conteúdo lado a lado, abra os arquivos listados acima nas duas pastas.');
  }

  console.log('Lembre-se: a solução é uma referência. Uma abordagem diferente pode estar correta.');
}

try {
  main();
} catch (error) {
  console.error(`\nErro: ${error.message}`);
  process.exitCode = 1;
}
