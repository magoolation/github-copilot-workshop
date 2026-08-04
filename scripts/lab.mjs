/**
 * Cria ou reinicia a área de trabalho de um laboratório.
 *
 *   npm run lab -- --list          lista os laboratórios
 *   npm run lab -- 1/2             copia start/ para work/
 *   npm run lab -- 1/2 --reset     descarta work/ e copia start/ de novo
 *
 * A pasta `work/` é a única que o aluno edita. `start/` e `solution/` são
 * geradas e nunca devem ser alteradas à mão.
 */
import { existsSync, rmSync } from 'node:fs';
import { join, relative } from 'node:path';
import { GENERATED_MARKER, ROOT, copyTree, listLabs, removeTree, resolveLab } from './lib/workshop.mjs';

const args = process.argv.slice(2);
const wantsList = args.includes('--list') || args.includes('-l');
const reset = args.includes('--reset') || args.includes('--force');
const query = args.find(arg => !arg.startsWith('-'));

function printList() {
  const labs = listLabs();
  let currentModule = '';
  console.log('Laboratórios disponíveis:\n');
  for (const lab of labs) {
    if (lab.moduleName !== currentModule) {
      currentModule = lab.moduleName;
      console.log(`  ${currentModule}`);
    }
    const tempo = lab.meta.tempoMin ? `${String(lab.meta.tempoMin).padStart(2)} min` : '     ';
    const atalho = `${lab.moduleName.replace(/^modulo/, '').slice(0, 2)}/${lab.labName.replace('lab', '')}`;
    console.log(`    ${lab.labName}  ${tempo}  ${lab.meta.titulo ?? ''}`);
    console.log(`            npm run lab -- ${atalho}`);
  }
  console.log('\nCada laboratório é independente. Você pode fazer na ordem que quiser.');
}

function printBriefing(lab, action) {
  const workRelative = relative(ROOT, lab.workDir).replaceAll('\\', '/');
  const atalho = `${lab.moduleName.replace(/^modulo/, '').slice(0, 2)}/${lab.labName.replace('lab', '')}`;

  console.log(`\n${action}: ${lab.meta.titulo ?? lab.id}`);
  console.log(`Pasta de trabalho: ${workRelative}`);
  if (lab.meta.tempoMin) console.log(`Tempo sugerido: ${lab.meta.tempoMin} minutos`);

  console.log('\nAbra a pasta de trabalho como projeto no VS Code para que as instruções');
  console.log('do Copilot que estão dentro dela sejam aplicadas:');
  console.log(`  code ${workRelative}`);

  console.log('\nRoteiro do laboratório:');
  console.log(`  labs/${lab.id}/README.md`);

  const validacao = lab.meta.validacao ?? ['test'];
  console.log('\nValidação:');
  for (const kind of validacao) {
    console.log(`  npm run lab:${kind === 'a11y' ? 'a11y' : kind} -- ${atalho}`);
  }
  console.log(`  npm run lab:check -- ${atalho}        (roda tudo)`);

  console.log('\nQuando quiser comparar com a solução de referência:');
  console.log(`  npm run lab:diff -- ${atalho}`);

  console.log('\nPara começar de novo do zero:');
  console.log(`  npm run lab -- ${atalho} --reset`);
}

function main() {
  if (wantsList || !query) {
    printList();
    if (!query && !wantsList) {
      console.log('\nInforme um laboratório. Exemplo: npm run lab -- 1/1');
      process.exitCode = 1;
    }
    return;
  }

  const lab = resolveLab(query);

  if (!existsSync(lab.startDir)) {
    throw new Error(`start/ não existe para ${lab.id}. Rode: npm run build:labs`);
  }

  const workExists = existsSync(lab.workDir);
  if (workExists && !reset) {
    const workRelative = relative(ROOT, lab.workDir).replaceAll('\\', '/');
    console.log(`\nVocê já tem trabalho em ${workRelative}. Nada foi alterado.`);
    console.log('Para continuar de onde parou, siga o README do laboratório.');
    console.log(`Para descartar e recomeçar: npm run lab -- ${query} --reset`);
    process.exitCode = 1;
    return;
  }

  if (workExists) removeTree(lab.workDir);
  copyTree(lab.startDir, lab.workDir);
  rmSync(join(lab.workDir, GENERATED_MARKER), { force: true });

  printBriefing(lab, workExists ? 'Laboratório reiniciado' : 'Laboratório preparado');
}

try {
  main();
} catch (error) {
  console.error(`\nErro: ${error.message}`);
  process.exitCode = 1;
}
