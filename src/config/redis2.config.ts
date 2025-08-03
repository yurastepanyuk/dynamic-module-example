import { ConfigOptionsI } from "./config.interface";

export class Redis2Config implements ConfigOptionsI  {
    public host = 'localhost';
    public port = 2222;
    public name=  'REDIS_2';
}