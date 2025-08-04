import { Module } from '@nestjs/common';
import { ConfigModule } from '../../config/config.module';
import { Redis2Config } from '../../config/redis2.config';
import { FooModule } from '../../lib/foo/foo.module';
import { FooService } from '../../lib/foo/foo.service';

@Module({
  imports: [
    FooModule.forRootAsync({
      imports: [ConfigModule],
      useClass: Redis2Config,
    }),
  ],
  providers: [
    {
      provide: 'FOO_2',
      inject: [FooService],
      useFactory: (fooService: FooService) => fooService,
    },
    {
      provide: 'FOO_2',
      useExisting: FooService,
    },
  ],
  exports: ['FOO_2'],
})
export class Foo2Module {}
