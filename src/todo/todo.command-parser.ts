import { Injectable } from '@nestjs/common';

export type TodoCommand =
  | {
      type: 'add';
      text: string;
    }
  | {
      type: 'list';
    }
  | {
      type: 'done';
      id: number;
    }
  | {
      type: 'remove';
      id: number;
    }
  | {
      type: 'clear';
    }
  | {
      type: 'unknown';
      raw: string;
    };

@Injectable()
export class TodoCommandParser {
  parse(input: string): TodoCommand {
    if (input === 'clear') {
      return { type: 'clear' };
    }

    const removeMatch = input.match(/^remove\s+(\d+)$/);
    if (removeMatch) {
      return {
        type: 'remove',
        id: Number(removeMatch[1]),
      };
    }

    const doneMatch = input.match(/^done\s+(\d+)$/);
    if (doneMatch) {
      return {
        type: 'done',
        id: Number(doneMatch[1]),
      };
    }

    if (input === 'list') {
      return { type: 'list' };
    }

    if (input.startsWith('add ')) {
      return {
        type: 'add',
        text: input.slice(4),
      };
    }

    return {
      type: 'unknown',
      raw: input,
    };
  }
}
