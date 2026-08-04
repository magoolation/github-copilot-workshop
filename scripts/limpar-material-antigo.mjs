/**
 * Remove o material da versão anterior do workshop, substituído pela nova estrutura.
 *
 *   node scripts/limpar-material-antigo.mjs --dry-run   (padrão: só lista)
 *   node scripts/limpar-material-antigo.mjs --apply     (remove de verdade)
 *
 * O que sai e por quê:
 *   src/ e tests/          -> viraram app-base/src e app-base/tests
 *   solutions/             -> cada lab agora tem a sua própria solution/
 *   labs/lab0X-...         -> viraram labs/moduloXX-.../labN
 *   .github/prompts|agents|skills -> vivem em app-base/.github e são copiados
 *                                    para cada lab e para demos/app
 *   docs/issues/001-corrigir-ordenacao-prioridade.md -> cada lab traz as suas issues
 *   scripts/check-a11y.mjs -> virou app-base/scripts/check-a11y.ts
 */
import { existsSync, rmSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT } from './lib/workshop.mjs';

const ALVOS = [
  { caminho: 'src', motivo: 'substituído por app-base/src' },
  { caminho: 'tests', motivo: 'substituído por app-base/tests' },
  { caminho: 'solutions', motivo: 'cada laboratório tem a sua própria solution/' },
  { caminho: 'labs/lab01-prompt-engineering', motivo: 'substituído por labs/modulo01-engenharia-de-prompt' },
  { caminho: 'labs/lab02-context-engineering', motivo: 'substituído por labs/modulo02-engenharia-de-contexto' },
  { caminho: 'labs/lab03-agent-mode', motivo: 'substituído por labs/modulo03-ask-plan-agent' },
  { caminho: 'labs/lab04-customization', motivo: 'substituído por labs/modulo04-customizacao' },
  { caminho: 'labs/lab05-mcp', motivo: 'substituído por labs/modulo05-mcp-e-governanca' },
  { caminho: 'labs/lab06-end-to-end', motivo: 'substituído por labs/modulo06-issue-ate-pr' },
  { caminho: '.github/prompts', motivo: 'agora vive em app-base/.github/prompts' },
  { caminho: '.github/agents', motivo: 'agora vive em app-base/.github/agents' },
  { caminho: '.github/skills', motivo: 'agora vive em app-base/.github/skills' },
  { caminho: 'docs/issues/001-corrigir-ordenacao-prioridade.md', motivo: 'cada laboratório traz as suas próprias issues' },
  { caminho: 'scripts/check-a11y.mjs', motivo: 'substituído por app-base/scripts/check-a11y.ts' }
];

const aplicar = process.argv.includes('--apply');

let encontrados = 0;

for (const alvo of ALVOS) {
  const completo = join(ROOT, alvo.caminho);
  if (!existsSync(completo)) continue;

  encontrados += 1;
  const tipo = statSync(completo).isDirectory() ? 'pasta ' : 'arquivo';

  if (aplicar) {
    rmSync(completo, { recursive: true, force: true });
    console.log(`removido  ${tipo}  ${alvo.caminho}`);
  } else {
    console.log(`removeria ${tipo}  ${alvo.caminho}`);
    console.log(`                    ${alvo.motivo}`);
  }
}

if (encontrados === 0) {
  console.log('Nada a remover. O repositório já está na estrutura nova.');
} else if (aplicar) {
  console.log(`\n${encontrados} item(ns) removido(s).`);
  console.log('Valide com: npm run verify:labs');
} else {
  console.log(`\n${encontrados} item(ns) seriam removidos.`);
  console.log('Para remover de verdade: node scripts/limpar-material-antigo.mjs --apply');
}
