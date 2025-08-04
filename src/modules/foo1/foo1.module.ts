import * as http from 'node:http';

import { Module } from '@nestjs/common';
import { ConfigModule } from '../../config/config.module';
import { Redis1Config } from '../../config/redis1.config';
import { Redis2Config } from '../../config/redis2.config';
import { FooModule } from '../../lib/foo/foo.module';
import { FooService } from '../../lib/foo/foo.service';

@Module({
  imports: [
    FooModule.forRootAsync({
      imports: [ConfigModule],
      inject: [Redis1Config, Redis2Config],
      useFactory: async (config1: Redis1Config, config2: Redis2Config) => {
        console.log('config 1 =>', config1);
        console.log('config 2 =>', config2);

        await Promise.resolve();

        await new Promise((resolve) => {
          http.get('http://google.com', (res) => {
            console.log('google.com =>', res.statusCode);

            resolve('');
          });
        });

        console.log('PROMISE RESOLVED');

        return config1;
      },
    }),
  ],
  providers: [
    {
      provide: 'FOO_1',
      useExisting: FooService,
    },
  ],
  exports: ['FOO_1'],
})
export class Foo1Module {}
