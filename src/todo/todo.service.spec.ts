import { TodoService } from './todo.service';

describe('TodoService', () => {
  it('returns an empty list initially', () => {
    const service = new TodoService();

    expect(service.list()).toEqual([]);
  });

  it('adds a todo item', () => {
    const service = new TodoService();

    expect(service.add('buy milk')).toEqual({
      id: 1,
      text: 'buy milk',
      done: false,
    });
  });

  it('lists the item after add', () => {
    const service = new TodoService();

    service.add('buy milk');

    expect(service.list()).toEqual([
      {
        id: 1,
        text: 'buy milk',
        done: false,
      },
    ]);
  });
});
