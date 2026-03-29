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
    const normalizedInput = input.trim();

    if (normalizedInput === 'clear') {
      return { type: 'clear' };
    }

    const removeMatch = normalizedInput.match(/^remove\s+(\d+)$/);
    if (removeMatch) {
      return {
        type: 'remove',
        id: Number(removeMatch[1]),
      };
    }

    const doneMatch = normalizedInput.match(/^done\s+(\d+)$/);
    if (doneMatch) {
      return {
        type: 'done',
        id: Number(doneMatch[1]),
      };
    }

    if (normalizedInput === 'list') {
      return { type: 'list' };
    }

    if (normalizedInput.startsWith('add ')) {
      return {
        type: 'add',
        text: normalizedInput.slice(4),
      };
    }

    return {
      type: 'unknown',
      raw: normalizedInput,
    };
  }
}
