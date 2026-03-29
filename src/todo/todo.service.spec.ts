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

  it('increments ids for each added item', () => {
    const service = new TodoService();

    service.add('buy milk');
    const second = service.add('learn nest');

    expect(second.id).toBe(2);
    expect(service.list().map((item) => item.id)).toEqual([1, 2]);
  });
});
