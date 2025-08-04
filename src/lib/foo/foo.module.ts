import { DynamicModule, Module, Provider } from '@nestjs/common';
import { FooConfigAsync } from 'src/lib/foo/foo.interface';
import { FOO_CONFIG } from './foo-constants';
import { FooService } from './foo.service';

@Module({})
export class FooModule {
  static forRootAsync(options: FooConfigAsync): DynamicModule {
    return {
      module: FooModule,
      imports: options.imports,
      providers: [this.createConfigProvider(options), FooService],
      exports: [FooService],
    };
  }

  private static createConfigProvider(options: FooConfigAsync): Provider {
    if (options?.useFactory) {
      return {
        provide: FOO_CONFIG,
        inject: options.inject,
        useFactory: options.useFactory,
      };
    }

    if (options?.useClass) {
      return {
        provide: FOO_CONFIG,
        useClass: options.useClass,
      };
    }

    if (options?.useExisting) {
      return {
        provide: FOO_CONFIG,
        useExisting: options.useExisting,
      };
    }

    throw new Error('Invalid configuration');
  }
}
