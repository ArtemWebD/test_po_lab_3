export type TodoCommand =
  | {
      type: 'add';
      text: string;
    }
  | {
      type: 'list';
    }
  | {
      type: 'unknown';
      raw: string;
    };

export class TodoCommandParser {
  parse(input: string): TodoCommand {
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
