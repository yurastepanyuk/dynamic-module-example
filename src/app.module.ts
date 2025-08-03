import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from './config/config.module';
import { Redis1Config } from './config/redis1.config';
import { Redis2Config } from './config/redis2.config';
import { FooModule } from './lib/foo/foo.module';

@Module({
  imports: [
    ConfigModule,
    FooModule.forRoot(new Redis1Config()),
    FooModule.forRoot(new Redis2Config()),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
