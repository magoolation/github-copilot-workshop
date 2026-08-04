import { beforeEach, describe, expect, it } from 'vitest';
import { TaskStore } from '../src/store.js';
import { makeTask } from './fixtures.js';

describe('TaskStore', () => {
  let store: TaskStore;
  let alvo: ReturnType<typeof makeTask>;

  beforeEach(() => {
    alvo = makeTask({ tags: ['a11y', 'ui'] });
    store = new TaskStore([alvo, makeTask({ tags: ['docs'] })]);
  });

  it('guarda e recupera por id', () => {
    expect(store.get(alvo.id)?.id).toBe(alvo.id);
    expect(store.size).toBe(2);
  });

  it('normaliza tags na escrita', () => {
    const criada = store.add(makeTask({ tags: ['  Docs', 'docs'] }));
    expect(criada.tags).toEqual(['docs']);
  });

  it('recusa id duplicado', () => {
    expect(() => store.add(alvo)).toThrow();
  });

  it('busca por tag ignorando caixa', () => {
    expect(store.byTag('A11Y')).toHaveLength(1);
  });

  it('mantém o índice sincronizado ao trocar as tags', () => {
    store.update(alvo.id, { tags: ['backend'] });
    expect(store.byTag('a11y')).toHaveLength(0);
    expect(store.byTag('backend')).toHaveLength(1);
  });

  it('mantém o índice sincronizado ao remover', () => {
    expect(store.remove(alvo.id)).toBe(true);
    expect(store.byTag('a11y')).toHaveLength(0);
    expect(store.byTag('ui')).toHaveLength(0);
    expect(store.all()).toHaveLength(1);
  });

  it('não deixa tag órfã no catálogo', () => {
    store.remove(alvo.id);
    expect(store.tags()).toEqual(['docs']);
  });

  it('ignora remoção de id inexistente', () => {
    expect(store.remove('nao-existe')).toBe(false);
  });

  it('rejeita atualização de id inexistente', () => {
    expect(() => store.update('nao-existe', { title: 'x' })).toThrow();
  });
});
