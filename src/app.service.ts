import { Inject, Injectable } from '@nestjs/common';
import { FooService } from './lib/foo/foo.service';

@Injectable()
export class AppService {
  constructor(
    @Inject('FOO_1') private readonly foo1: FooService,
    @Inject('FOO_2') private readonly foo2: FooService,
  ) {}

  getHello(): string {
    console.log('foo1.getInfo()' + this.foo1.getInfo());
    console.log('foo2.getInfo()' + this.foo2.getInfo());

    return 'Hello World!';
  }
}
