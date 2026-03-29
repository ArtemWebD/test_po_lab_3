import { Test } from '@nestjs/testing';
import { AppModule } from './app.module';
import { TodoCli } from './todo/todo.cli';

describe('AppModule', () => {
  it('provides TodoCli from Nest container', async () => {
    const testingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    const cli = testingModule.get(TodoCli);

    expect(cli).toBeInstanceOf(TodoCli);
  });
});
