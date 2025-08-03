import { Module } from '@nestjs/common';
import { Redis1Config } from './redis1.config';
import { Redis2Config } from './redis2.config';

const providers = [
    Redis1Config,
    Redis2Config
]

@Module({
    providers,
    exports: providers,
  })
export class ConfigModule {}