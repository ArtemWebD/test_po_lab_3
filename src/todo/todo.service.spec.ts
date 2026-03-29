import { TodoService } from './todo.service';

describe('TodoService', () => {
  it('returns an empty list initially', () => {
    const service = new TodoService();

    expect(service.list()).toEqual([]);
  });
});
