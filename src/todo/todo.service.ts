export type TodoItem = {
  id: number;
  text: string;
  done: boolean;
};

export class TodoService {
  private readonly items: TodoItem[] = [];

  list(): TodoItem[] {
    return this.items;
  }

  add(text: string): TodoItem {
    const item: TodoItem = {
      id: 1,
      text,
      done: false,
    };

    this.items.push(item);

    return item;
  }
}
