/**
 * Materializa as pastas `start/` e `solution/` de cada laboratório.
 *
 * Regra de composição:
 *   start/    = app-base  -  meta.remover          +  overlay-start
 *   solution/ = start     -  meta.removerNaSolucao +  overlay-solution
 *
 * Assim uma correção no `app-base/` se propaga para os 18 laboratórios com um
 * único comando, e as diferenças de cada lab ficam isoladas em arquivos pequenos.
 *
 * Uso:
 *   node scripts/build-labs.mjs
 *   node scripts/build-labs.mjs --lab 1/2
 *   node scripts/build-labs.mjs --only-demo
 *   node scripts/build-labs.mjs --force      (sobrescreve pasta sem marcador)
 */
import { existsSync, readFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import {
  APP_BASE,
  DEMO_APP,
  GENERATED_MARKER,
  LABS_SRC,
  copyTree,
  isGeneratedDir,
  listLabs,
  relativePosix,
  removeTree,
  resolveLab,
  ROOT,
  writeJson,
  writeText
} from './lib/workshop.mjs';

const args = process.argv.slice(2);
const force = args.includes('--force');
const onlyDemo = args.includes('--only-demo');
const labFilter = args.includes('--lab') ? args[args.indexOf('--lab') + 1] : null;

function markerContent(source) {
  return [
    '# Pasta gerada automaticamente',
    '',
    'Não edite nada aqui. O conteúdo é reescrito por `npm run build:labs`.',
    '',
    `Origem: \`app-base/\` + \`${source}\``,
    '',
    'Para trabalhar no laboratório, crie a sua área com:',
    '',
    '```bash',
    'npm run lab -- <modulo>/<lab>',
    '```',
    ''
  ].join('\n');
}

function assertWritable(target) {
  if (!existsSync(target)) return;
  if (isGeneratedDir(target) || force) return;
  throw new Error(
    `A pasta ${target} existe e não tem o marcador ${GENERATED_MARKER}.\n` +
      'Se ela realmente pode ser descartada, rode novamente com --force.'
  );
}

function removeListed(target, paths = []) {
  for (const relativePath of paths) {
    rmSync(join(target, relativePath), { recursive: true, force: true });
  }
}

function patchManifest(target, name, description) {
  const manifestPath = join(target, 'package.json');
  if (!existsSync(manifestPath)) return;
  const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
  manifest.name = name;
  manifest.description = description;
  writeJson(manifestPath, manifest);
}

function patchTsconfig(target) {
  const tsconfigPath = join(target, 'tsconfig.json');
  if (!existsSync(tsconfigPath)) return;
  const tsconfig = JSON.parse(readFileSync(tsconfigPath, 'utf8'));
  tsconfig.extends = relativePosix(target, join(ROOT, 'tsconfig.base.json'));
  writeJson(tsconfigPath, tsconfig);
}

function slug(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function restoreFromBase(target, files = []) {
  for (const relativePath of files) {
    const source = join(APP_BASE, relativePath);
    if (!existsSync(source)) {
      throw new Error(`restaurarNaSolucao aponta para arquivo inexistente em app-base: ${relativePath}`);
    }
    copyTree(source, join(target, relativePath));
  }
}

/**
 * Aplica os passos em ordem sobre uma cópia limpa do `app-base`.
 * Um passo é `{ overlay }`, `{ restore: [...] }` ou `{ remove: [...] }`.
 */
function materialize({ target, steps, name, description, source }) {
  assertWritable(target);
  removeTree(target);
  copyTree(APP_BASE, target);

  for (const step of steps) {
    if (step.remove) removeListed(target, step.remove);
    if (step.restore) restoreFromBase(target, step.restore);
    if (step.overlay && existsSync(step.overlay)) copyTree(step.overlay, target);
  }

  patchManifest(target, name, description);
  patchTsconfig(target);
  writeText(join(target, GENERATED_MARKER), markerContent(source));
}

function buildLab(lab) {
  const overlayStart = join(lab.srcDir, 'overlay-start');
  const overlaySolution = join(lab.srcDir, 'overlay-solution');
  const titulo = lab.meta.titulo ?? lab.id;
  const remover = lab.meta.remover ?? [];

  // Nome e descrição são iguais nas duas pastas de propósito: assim `npm run lab:diff`
  // mostra só o que o aluno mudou, sem ruído de metadados.
  const name = `taskflow-${slug(lab.moduleName)}-${lab.labName}`;
  const description = `Laboratório: ${titulo}`;

  materialize({
    target: lab.startDir,
    steps: [{ remove: remover }, { overlay: overlayStart }],
    name,
    description,
    source: `labs-src/${lab.id}/overlay-start`
  });

  materialize({
    target: lab.solutionDir,
    steps: [
      { remove: remover },
      { overlay: overlayStart },
      // Arquivos que a solução simplesmente devolve ao estado correto do app-base.
      { restore: lab.meta.restaurarNaSolucao ?? [] },
      { overlay: overlaySolution },
      { remove: lab.meta.removerNaSolucao ?? [] }
    ],
    name,
    description,
    source: `labs-src/${lab.id}/overlay-solution`
  });

  return lab.id;
}

function buildDemo() {
  const demoSrc = join(LABS_SRC, '_demo');
  const demoMeta = JSON.parse(readFileSync(join(demoSrc, 'demo.json'), 'utf8'));
  materialize({
    target: DEMO_APP,
    steps: [{ remove: demoMeta.remover ?? [] }, { overlay: join(demoSrc, 'overlay') }],
    name: 'taskflow-demos',
    description: 'Cópia do TaskFlow usada nas demonstrações do instrutor.',
    source: 'labs-src/_demo/overlay'
  });
}

function main() {
  if (!existsSync(APP_BASE)) {
    throw new Error('app-base/ não encontrado. Ele é a fonte de todos os laboratórios.');
  }

  if (onlyDemo) {
    buildDemo();
    console.log('Aplicação das demos regenerada em demos/app.');
    return;
  }

  const labs = labFilter ? [resolveLab(labFilter)] : listLabs();
  if (labs.length === 0) {
    throw new Error('Nenhum laboratório encontrado em labs-src/.');
  }

  for (const lab of labs) {
    console.log(`  ok  ${buildLab(lab)}`);
  }

  if (!labFilter && existsSync(join(LABS_SRC, '_demo'))) {
    buildDemo();
    console.log('  ok  demos/app');
  }

  console.log(`\n${labs.length} laboratório(s) gerado(s) a partir de app-base/.`);
  console.log('Valide com: npm run verify:labs');
}

try {
  main();
} catch (error) {
  console.error(`\nErro: ${error.message}`);
  process.exitCode = 1;
}
