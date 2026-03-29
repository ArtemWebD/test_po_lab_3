import { NestFactory } from '@nestjs/core';
import { createInterface } from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';
import { AppModule } from './app.module';
import { TodoCli } from './todo/todo.cli';

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule, {
    logger: false,
  });
  const cli = app.get(TodoCli);

  const args = process.argv.slice(2);
  if (args.length > 0) {
    const result = cli.execute(args.join(' '));
    console.log(result);
    await app.close();
    return;
  }

  const reader = createInterface({ input, output });
  console.log(
    'TODO CLI started. Commands: add <text>, list, done <id>, remove <id>, clear, exit',
  );

  while (true) {
    const line = (await reader.question('todo> ')).trim();

    if (!line) {
      continue;
    }

    if (line === 'exit') {
      break;
    }

    const result = cli.execute(line);
    console.log(result);
  }

  reader.close();
  await app.close();
}

void bootstrap();
