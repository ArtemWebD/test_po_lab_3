import { Module } from '@nestjs/common';
import { TodoCli } from './todo/todo.cli';
import { TodoCommandParser } from './todo/todo.command-parser';
import { TodoService } from './todo/todo.service';

@Module({
  imports: [],
  controllers: [],
  providers: [TodoService, TodoCommandParser, TodoCli],
})
export class AppModule {}
