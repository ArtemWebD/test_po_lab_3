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
      text,
      done: false,
    };

    this.items.push(item);
    this.nextId += 1;

    return item;
  }
}
