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

  it('marks an existing todo as done', () => {
    const service = new TodoService();

    const item = service.add('buy milk');
    const wasMarked = service.markDone(item.id);

    expect(wasMarked).toBe(true);
    expect(service.list()[0]).toEqual({
      id: 1,
      text: 'buy milk',
      done: true,
    });
  });

  it('removes an existing todo', () => {
    const service = new TodoService();

    const item = service.add('buy milk');
    const wasRemoved = service.remove(item.id);

    expect(wasRemoved).toBe(true);
    expect(service.list()).toEqual([]);
  });

  it('trims todo text on add', () => {
    const service = new TodoService();

    const item = service.add('  buy milk  ');

    expect(item.text).toBe('buy milk');
  });

  it('throws when todo text is empty', () => {
    const service = new TodoService();

    expect(() => service.add('   ')).toThrow('Todo text cannot be empty');
  });

  it('clears all todos', () => {
    const service = new TodoService();

    service.add('first');
    service.add('second');
    service.clear();

    expect(service.list()).toEqual([]);
  });

  it('returns a new array from list', () => {
    const service = new TodoService();
    service.add('first');

    const firstSnapshot = service.list();
    const secondSnapshot = service.list();

    expect(firstSnapshot).not.toBe(secondSnapshot);
    expect(secondSnapshot).toEqual(firstSnapshot);
  });

  it('protects internal items from external mutation', () => {
    const service = new TodoService();
    service.add('first');

    const snapshot = service.list();
    snapshot[0].text = 'changed outside';

    expect(service.list()[0].text).toBe('first');
  });

  it('counts pending todos', () => {
    const service = new TodoService();
    const first = service.add('first');
    service.add('second');

    service.markDone(first.id);

    expect(service.pendingCount()).toBe(1);
  });
});
