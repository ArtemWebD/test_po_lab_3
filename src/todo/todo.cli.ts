import { TodoCommandParser } from './todo.command-parser';
import { TodoService } from './todo.service';

export class TodoCli {
  constructor(
    private readonly service: TodoService,
    private readonly parser: TodoCommandParser,
  ) {}

  execute(input: string): string {
    const command = this.parser.parse(input);

    if (command.type === 'add') {
      const item = this.service.add(command.text);
      return `Added #${item.id}: ${item.text}`;
    }

    return 'Unknown command';
  }
}
