import { TodoCommandParser } from './todo.command-parser';

describe('TodoCommandParser', () => {
  it('parses add command', () => {
    const parser = new TodoCommandParser();

    expect(parser.parse('add buy milk')).toEqual({
      type: 'add',
      text: 'buy milk',
    });
  });

  it('parses list command', () => {
    const parser = new TodoCommandParser();

    expect(parser.parse('list')).toEqual({ type: 'list' });
  });
});
