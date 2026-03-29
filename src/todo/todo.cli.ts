import { Injectable } from '@nestjs/common';
import { TodoCommandParser } from './todo.command-parser';
import { TodoService } from './todo.service';

@Injectable()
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

    if (command.type === 'list') {
      const items = this.service.list();
      if (items.length === 0) {
        return 'No todos';
      }

      return items
        .map((item) => `#${item.id} [${item.done ? 'x' : ' '}] ${item.text}`)
        .join('\n');
    }

    if (command.type === 'done') {
      const isMarked = this.service.markDone(command.id);
      return isMarked ? `Done #${command.id}` : `Todo #${command.id} not found`;
    }

    if (command.type === 'remove') {
      const isRemoved = this.service.remove(command.id);
      return isRemoved
        ? `Removed #${command.id}`
        : `Todo #${command.id} not found`;
    }

    if (command.type === 'clear') {
      this.service.clear();
      return 'Cleared';
    }

    return 'Unknown command';
  }
}
