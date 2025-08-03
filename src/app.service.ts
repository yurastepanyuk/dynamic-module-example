import { Inject, Injectable } from '@nestjs/common';
import { FooService } from './lib/foo/foo.service';

@Injectable()
export class AppService {

  constructor(
    @Inject('REDIS_1') private readonly redis1: FooService,
    @Inject('REDIS_2') private readonly redis2: FooService,
  ) {}

  getHello(): string {
    console.log('redis1.getInfo()' + this.redis1.getInfo());
    console.log('redis2.getInfo()' + this.redis2.getInfo());
    
    return 'Hello World!';
  }
}
