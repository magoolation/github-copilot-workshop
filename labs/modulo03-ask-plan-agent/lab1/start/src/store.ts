import { normalizeTags } from './task.js';
import type { Task } from './types.js';

/**
 * Repositório em memória com índice invertido por tag.
 *
 * O índice existe para que `byTag` não precise varrer todas as tarefas.
 * Qualquer escrita precisa manter o índice sincronizado com `tasks`.
 */
export class TaskStore {
  private readonly tasks = new Map<string, Task>();
  private readonly tagIndex = new Map<string, Set<string>>();

  constructor(initial: Task[] = []) {
    for (const task of initial) this.add(task);
  }

  get size(): number {
    return this.tasks.size;
  }

  add(task: Task): Task {
    if (this.tasks.has(task.id)) {
      throw new Error(`Tarefa já existe: ${task.id}`);
    }
    const stored: Task = { ...task, tags: normalizeTags(task.tags) };
    this.tasks.set(stored.id, stored);
    this.indexTags(stored.id, stored.tags);
    return stored;
  }

  get(id: string): Task | undefined {
    return this.tasks.get(id);
  }

  all(): Task[] {
    return [...this.tasks.values()];
  }

  update(id: string, patch: Partial<Omit<Task, 'id'>>): Task {
    const current = this.tasks.get(id);
    if (!current) {
      throw new Error(`Tarefa não encontrada: ${id}`);
    }
    const updated: Task = {
      ...current,
      ...patch,
      id: current.id,
      tags: patch.tags ? normalizeTags(patch.tags) : current.tags
    };
    this.unindexTags(id, current.tags);
    this.tasks.set(id, updated);
    this.indexTags(id, updated.tags);
    return updated;
  }

  remove(id: string): boolean {
    const current = this.tasks.get(id);
    if (!current) return false;
    this.unindexTags(id, current.tags);
    return this.tasks.delete(id);
  }

  byTag(tag: string): Task[] {
    const ids = this.tagIndex.get(tag.trim().toLowerCase());
    if (!ids) return [];
    const found: Task[] = [];
    for (const id of ids) {
      const task = this.tasks.get(id);
      if (task) found.push(task);
    }
    return found;
  }

  tags(): string[] {
    return [...this.tagIndex.keys()].sort();
  }

  private indexTags(id: string, tags: string[]): void {
    for (const tag of tags) {
      const bucket = this.tagIndex.get(tag);
      if (bucket) {
        bucket.add(id);
      } else {
        this.tagIndex.set(tag, new Set([id]));
      }
    }
  }

  private unindexTags(id: string, tags: string[]): void {
    for (const tag of tags) {
      const bucket = this.tagIndex.get(tag);
      if (!bucket) continue;
      bucket.delete(id);
      if (bucket.size === 0) this.tagIndex.delete(tag);
    }
  }
}
