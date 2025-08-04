import { FooConfig } from '../lib/foo/foo.interface';

export class Redis1Config implements FooConfig {
  public host = 'localhost';
  public port = 1111;
  public name = 'REDIS_1';
}
