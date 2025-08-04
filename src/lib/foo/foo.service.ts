import { Inject, Injectable } from '@nestjs/common';

import { FOO_CONFIG } from './foo-constants';
import { FooConfig } from './foo.interface';

@Injectable()
export class FooService {
  constructor(@Inject(FOO_CONFIG) readonly config: FooConfig) {}

  getInfo() {
    return `FooService from DynamicModule name ${this.config.name}`;
  }
}
