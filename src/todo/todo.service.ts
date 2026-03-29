export type TodoItem = {
  id: number;
  text: string;
  done: boolean;
};

export class TodoService {
  list(): TodoItem[] {
    return [];
  }

  add(text: string): TodoItem {
    return {
      id: 1,
      text,
      done: false,
    };
  }
}
