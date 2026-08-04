import { createRequire } from 'node:module';
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, posix, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));

export const ROOT = resolve(here, '..', '..');
export const APP_BASE = join(ROOT, 'app-base');
export const LABS_DIR = join(ROOT, 'labs');
export const LABS_SRC = join(ROOT, 'labs-src');
export const DEMO_APP = join(ROOT, 'demos', 'app');

/** Marcador escrito nas pastas geradas. Sem ele, o gerador não sobrescreve nada. */
export const GENERATED_MARKER = '.gerado-automaticamente';

export const CHECK_KINDS = ['build', 'test', 'lint', 'a11y', 'start'];

// ---------------------------------------------------------------- descoberta

function isDir(path) {
  return existsSync(path) && statSync(path).isDirectory();
}

function readJson(path) {
  return JSON.parse(readFileSync(path, 'utf8'));
}

export function listModules() {
  if (!isDir(LABS_SRC)) return [];
  return readdirSync(LABS_SRC)
    .filter(name => !name.startsWith('_') && isDir(join(LABS_SRC, name)))
    .sort();
}

export function listLabs() {
  const labs = [];
  for (const moduleName of listModules()) {
    const moduleDir = join(LABS_SRC, moduleName);
    const labNames = readdirSync(moduleDir)
      .filter(name => /^lab\d+$/.test(name) && isDir(join(moduleDir, name)))
      .sort();
    for (const labName of labNames) {
      const srcDir = join(moduleDir, labName);
      const metaPath = join(srcDir, 'lab.json');
      const meta = existsSync(metaPath) ? readJson(metaPath) : {};
      labs.push({
        id: `${moduleName}/${labName}`,
        moduleName,
        labName,
        srcDir,
        dir: join(LABS_DIR, moduleName, labName),
        startDir: join(LABS_DIR, moduleName, labName, 'start'),
        solutionDir: join(LABS_DIR, moduleName, labName, 'solution'),
        workDir: join(LABS_DIR, moduleName, labName, 'work'),
        meta
      });
    }
  }
  return labs;
}

/**
 * Aceita formas curtas: `modulo01-engenharia-de-prompt/lab2`, `modulo01/lab2`,
 * `01/2`, `1/2`. Retorna erro com sugestões quando a busca é ambígua.
 */
export function resolveLab(query) {
  const labs = listLabs();
  if (!query) {
    throw new Error('Informe o laboratório. Exemplo: npm run lab -- 1/1');
  }

  const raw = String(query).replaceAll('\\', '/').replace(/^labs\//, '').replace(/\/+$/, '');
  const parts = raw.split('/').filter(Boolean);
  const modulePart = parts[0] ?? '';
  const labPart = parts[1] ?? '';

  const moduleDigits = /^\d+$/.test(modulePart) ? String(Number(modulePart)).padStart(2, '0') : null;
  const labDigits = /^\d+$/.test(labPart) ? labPart : labPart.replace(/^lab/i, '');

  const matches = labs.filter(lab => {
    const moduleOk = moduleDigits
      ? lab.moduleName.startsWith(`modulo${moduleDigits}`)
      : lab.moduleName.toLowerCase().includes(modulePart.toLowerCase());
    if (!moduleOk) return false;
    if (!labPart) return true;
    return lab.labName === `lab${labDigits}`;
  });

  if (matches.length === 1) return matches[0];
  if (matches.length === 0) {
    throw new Error(`Laboratório "${query}" não encontrado.\nDisponíveis:\n${labs.map(lab => `  ${lab.id}`).join('\n')}`);
  }
  throw new Error(`"${query}" é ambíguo. Escolha um:\n${matches.map(lab => `  ${lab.id}`).join('\n')}`);
}

// ---------------------------------------------------------------- arquivos

export function removeTree(path) {
  rmSync(path, { recursive: true, force: true });
}

export function copyTree(source, target) {
  cpSync(source, target, { recursive: true });
}

export function writeText(path, content) {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, content, 'utf8');
}

export function writeJson(path, value) {
  writeText(path, `${JSON.stringify(value, null, 2)}\n`);
}

export function listFilesRecursive(root, base = root) {
  if (!isDir(root)) return [];
  const found = [];
  for (const entry of readdirSync(root, { withFileTypes: true })) {
    const full = join(root, entry.name);
    if (entry.isDirectory()) {
      found.push(...listFilesRecursive(full, base));
    } else {
      found.push(relative(base, full).split(sep).join('/'));
    }
  }
  return found.sort();
}

/** Caminho relativo em estilo POSIX, para usar dentro de JSON de configuração. */
export function relativePosix(fromDir, toPath) {
  return relative(fromDir, toPath).split(sep).join(posix.sep);
}

export function isGeneratedDir(path) {
  return existsSync(join(path, GENERATED_MARKER));
}

// ---------------------------------------------------------------- execução

const require = createRequire(import.meta.url);

function binEntry(packageName, binName = packageName) {
  const manifestPath = require.resolve(`${packageName}/package.json`, { paths: [ROOT] });
  const manifest = readJson(manifestPath);
  const bin = typeof manifest.bin === 'string' ? manifest.bin : manifest.bin?.[binName];
  if (!bin) {
    throw new Error(`Pacote ${packageName} não declara o binário ${binName}.`);
  }
  return join(dirname(manifestPath), bin);
}

/**
 * Executa uma verificação sobre um diretório de aplicação.
 * Os binários são invocados por caminho, sem depender de PATH ou shell.
 */
export function runCheck(kind, targetDir, { silent = false } = {}) {
  const args = (() => {
    switch (kind) {
      case 'test':
        return [binEntry('vitest'), 'run', '--root', targetDir];
      case 'build':
        return [binEntry('typescript', 'tsc'), '--noEmit', '-p', join(targetDir, 'tsconfig.json')];
      case 'lint':
        return [binEntry('eslint'), targetDir];
      case 'a11y':
        return [binEntry('tsx'), join(targetDir, 'scripts', 'check-a11y.ts')];
      case 'start':
        return [binEntry('tsx'), join(targetDir, 'src', 'index.ts')];
      default:
        throw new Error(`Verificação desconhecida: ${kind}. Use uma de: ${CHECK_KINDS.join(', ')}`);
    }
  })();

  const result = spawnSync(process.execPath, args, {
    cwd: ROOT,
    stdio: silent ? 'pipe' : 'inherit',
    encoding: 'utf8'
  });

  const output = silent ? `${result.stdout ?? ''}${result.stderr ?? ''}` : '';
  return { ok: result.status === 0, status: result.status ?? 1, output };
}

