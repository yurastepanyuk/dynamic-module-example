import { Type } from '@nestjs/common';
import { ModuleMetadata } from '@nestjs/common/interfaces/modules/module-metadata.interface';

export interface FooConfig {
  host: string;
  port: number;
  name: string;
}

export interface FooConfigAsync extends Omit<ModuleMetadata, 'controllers'> {
  inject?: any[];
  imports?: any[];
  useFactory?: (...args: any[]) => FooConfig | Promise<FooConfig>;
  useClass?: Type<FooConfig>;
  useExisting?: Type<FooConfig>;
}
