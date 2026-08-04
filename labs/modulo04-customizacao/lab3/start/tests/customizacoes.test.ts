import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

/**
 * Lint das customizações do repositório.
 *
 * Skill e custom agent são artefatos versionados como qualquer outro código.
 * Se eles podem estar errados, eles podem ser verificados.
 *
 * Este arquivo não diz o que a sua skill deve fazer. Ele verifica o que toda
 * skill precisa ter para funcionar: identidade, gatilho de acionamento,
 * procedimento e formato de saída.
 */

const skillsDir = new URL('../.github/skills/', import.meta.url);
const agentsDir = new URL('../.github/agents/', import.meta.url);

interface Frontmatter {
  campos: Record<string, string>;
  corpo: string;
}

function lerFrontmatter(conteudo: string): Frontmatter {
  const normalizado = conteudo.replaceAll('\r\n', '\n');
  const match = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(normalizado);
  if (!match) return { campos: {}, corpo: normalizado };

  const campos: Record<string, string> = {};
  for (const linha of (match[1] ?? '').split('\n')) {
    const par = /^([a-zA-Z_]+):\s*(.*)$/.exec(linha);
    if (par?.[1]) {
      campos[par[1]] = (par[2] ?? '').trim().replace(/^"|"$/g, '');
    }
  }
  return { campos, corpo: match[2] ?? '' };
}

function listarSkills(): { pasta: string; frontmatter: Frontmatter }[] {
  if (!existsSync(skillsDir)) return [];
  return readdirSync(skillsDir, { withFileTypes: true })
    .filter(entry => entry.isDirectory())
    .map(entry => ({
      pasta: entry.name,
      frontmatter: lerFrontmatter(readFileSync(new URL(`${entry.name}/SKILL.md`, skillsDir), 'utf8'))
    }));
}

function listarAgents(): { arquivo: string; frontmatter: Frontmatter }[] {
  if (!existsSync(agentsDir)) return [];
  return readdirSync(agentsDir)
    .filter(name => name.endsWith('.agent.md'))
    .map(name => ({
      arquivo: name,
      frontmatter: lerFrontmatter(readFileSync(new URL(name, agentsDir), 'utf8'))
    }));
}

describe('skills do repositório', () => {
  const skills = listarSkills();

  it('existe pelo menos uma skill', () => {
    expect(skills.length).toBeGreaterThan(0);
  });

  it.each(skills.map(skill => [skill.pasta, skill] as const))(
    '%s: declara name igual ao nome da pasta',
    (pasta, skill) => {
      expect(skill.frontmatter.campos.name).toBe(pasta);
    }
  );

  it.each(skills.map(skill => [skill.pasta, skill] as const))(
    '%s: tem description longa o bastante para descrever quando acionar',
    (_pasta, skill) => {
      expect((skill.frontmatter.campos.description ?? '').length).toBeGreaterThanOrEqual(120);
    }
  );

  it.each(skills.map(skill => [skill.pasta, skill] as const))(
    '%s: enumera termos de acionamento na description',
    (_pasta, skill) => {
      const termos = (skill.frontmatter.campos.description ?? '').split(',').length - 1;
      expect(termos).toBeGreaterThanOrEqual(4);
    }
  );

  it.each(skills.map(skill => [skill.pasta, skill] as const))(
    '%s: documenta o procedimento',
    (_pasta, skill) => {
      expect(skill.frontmatter.corpo).toMatch(/^##\s+Procedimento\s*$/m);
    }
  );

  it.each(skills.map(skill => [skill.pasta, skill] as const))(
    '%s: documenta o formato de saída',
    (_pasta, skill) => {
      expect(skill.frontmatter.corpo).toMatch(/^##\s+Formato de saída\s*$/m);
    }
  );
});

describe('custom agents do repositório', () => {
  const agents = listarAgents();

  it('existe um agente de triagem chamado triador', () => {
    expect(agents.map(agent => agent.frontmatter.campos.name)).toContain('triador');
  });

  it.each(agents.map(agent => [agent.arquivo, agent] as const))(
    '%s: declara name e description',
    (_arquivo, agent) => {
      expect(agent.frontmatter.campos.name ?? '').not.toBe('');
      expect(agent.frontmatter.campos.description ?? '').not.toBe('');
    }
  );

  it.each(agents.map(agent => [agent.arquivo, agent] as const))(
    '%s: restringe as ferramentas de forma explícita',
    (_arquivo, agent) => {
      const tools = agent.frontmatter.campos.tools ?? '';
      expect(tools, 'o agente precisa declarar o campo tools').not.toBe('');
      expect(tools, 'ferramenta coringa "*" não é restrição').not.toContain('*');
      expect(tools).toMatch(/\[.+\]/);
    }
  );
});
