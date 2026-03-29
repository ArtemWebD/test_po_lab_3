import { Injectable } from '@nestjs/common';

export type TodoItem = {
  id: number;
  text: string;
  done: boolean;
};

@Injectable()
export class TodoService {
  private readonly items: TodoItem[] = [];
  private nextId = 1;

  list(): TodoItem[] {
    return this.items.map((item) => ({ ...item }));
  }

  add(text: string): TodoItem {
    const normalizedText = text.trim();
    if (!normalizedText) {
      throw new Error('Todo text cannot be empty');
    }

    const item: TodoItem = {
      id: this.nextId,
      text: normalizedText,
      done: false,
    };

    this.items.push(item);
    this.nextId += 1;

    return item;
  }

  markDone(id: number): boolean {
    const item = this.items.find((current) => current.id === id);
    if (!item) {
      return false;
    }

    item.done = true;
    return true;
  }

  remove(id: number): boolean {
    const itemIndex = this.items.findIndex((current) => current.id === id);
    if (itemIndex < 0) {
      return false;
    }

    this.items.splice(itemIndex, 1);
    return true;
  }

  clear(): void {
    this.items.length = 0;
  }

  pendingCount(): number {
    return this.items.filter((item) => !item.done).length;
  }
}
