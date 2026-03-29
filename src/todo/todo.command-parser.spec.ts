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

  it('parses done command with id', () => {
    const parser = new TodoCommandParser();

    expect(parser.parse('done 2')).toEqual({
      type: 'done',
      id: 2,
    });
  });

  it('parses remove command with id', () => {
    const parser = new TodoCommandParser();

    expect(parser.parse('remove 1')).toEqual({
      type: 'remove',
      id: 1,
    });
  });

  it('parses clear command', () => {
    const parser = new TodoCommandParser();

    expect(parser.parse('clear')).toEqual({ type: 'clear' });
  });

  it('returns unknown for invalid done id', () => {
    const parser = new TodoCommandParser();

    expect(parser.parse('done abc')).toEqual({
      type: 'unknown',
      raw: 'done abc',
    });
  });

  it('parses commands with surrounding spaces', () => {
    const parser = new TodoCommandParser();

    expect(parser.parse('   list   ')).toEqual({ type: 'list' });
  });
});
