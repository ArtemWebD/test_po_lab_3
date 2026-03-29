import { TodoCommandParser } from './todo.command-parser';
import { TodoCli } from './todo.cli';
import { TodoService } from './todo.service';

describe('TodoCli', () => {
  it('handles add command', () => {
    const service = new TodoService();
    const parser = new TodoCommandParser();
    const cli = new TodoCli(service, parser);

    expect(cli.execute('add buy milk')).toBe('Added #1: buy milk');
  });

  it('handles list command when empty', () => {
    const service = new TodoService();
    const parser = new TodoCommandParser();
    const cli = new TodoCli(service, parser);

    expect(cli.execute('list')).toBe('No todos');
  });

  it('shows one pending todo in list output', () => {
    const service = new TodoService();
    const parser = new TodoCommandParser();
    const cli = new TodoCli(service, parser);

    cli.execute('add buy milk');

    expect(cli.execute('list')).toBe('#1 [ ] buy milk');
  });

  it('handles done command for existing item', () => {
    const service = new TodoService();
    const parser = new TodoCommandParser();
    const cli = new TodoCli(service, parser);

    cli.execute('add buy milk');

    expect(cli.execute('done 1')).toBe('Done #1');
  });

  it('returns not found for done command with unknown id', () => {
    const service = new TodoService();
    const parser = new TodoCommandParser();
    const cli = new TodoCli(service, parser);

    expect(cli.execute('done 42')).toBe('Todo #42 not found');
  });

  it('handles remove command for existing item', () => {
    const service = new TodoService();
    const parser = new TodoCommandParser();
    const cli = new TodoCli(service, parser);

    cli.execute('add buy milk');

    expect(cli.execute('remove 1')).toBe('Removed #1');
  });

  it('handles clear command', () => {
    const service = new TodoService();
    const parser = new TodoCommandParser();
    const cli = new TodoCli(service, parser);

    cli.execute('add buy milk');

    expect(cli.execute('clear')).toBe('Cleared');
    expect(cli.execute('list')).toBe('No todos');
  });

  it('returns unknown command message', () => {
    const service = new TodoService();
    const parser = new TodoCommandParser();
    const cli = new TodoCli(service, parser);

    expect(cli.execute('abracadabra')).toBe('Unknown command');
  });
});
