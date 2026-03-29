export type TodoItem = {
  id: number;
  text: string;
  done: boolean;
};

export class TodoService {
  private readonly items: TodoItem[] = [];
  private nextId = 1;

  list(): TodoItem[] {
    return this.items;
  }

  add(text: string): TodoItem {
    const item: TodoItem = {
      id: this.nextId,
      text: text.trim(),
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
}
