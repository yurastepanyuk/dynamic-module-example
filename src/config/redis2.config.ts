import { FooConfig } from '../lib/foo/foo.interface';

export class Redis2Config implements FooConfig {
  public host = 'localhost';
  public port = 2222;
  public name = 'REDIS_2';
}
