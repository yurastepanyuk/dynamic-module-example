import { ConfigOptionsI } from './config.interface';

export class Redis1Config implements ConfigOptionsI {
    public host = 'localhost';
    public port = 1111;
    public name =  'REDIS_1';
}