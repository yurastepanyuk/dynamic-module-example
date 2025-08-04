import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from './config/config.module';

import { Foo1Module } from './modules/foo1/foo1.module';
import { Foo2Module } from './modules/foo2/foo2.module';

@Module({
  imports: [ConfigModule, Foo1Module, Foo2Module],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
