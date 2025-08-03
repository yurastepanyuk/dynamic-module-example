import { Module } from "@nestjs/common";
import { ConfigOptionsI } from "src/config/config.interface";
import { FooService } from "./foo.service";

@Module({})
export class FooModule {
    static forRoot(options: ConfigOptionsI) {
        const nameProvider = options.name;
        return {
            module: FooModule,
            providers: [
                {
                    provide: nameProvider,
                    useFactory: () => new FooService(options),
                }
            ],
            exports: [nameProvider],
        }
    }
}


// import { Module, DynamicModule } from '@nestjs/common';
// import { FooService } from './foo.service';
// import { redis1Config } from '../redis1.config';
// import { redis2Config } from '../redis2.config';

// @Module({})
// export class FooModule {
//   static forRoot(options: { redis1: any; redis2: any }): DynamicModule {
//     return {
//       module: FooModule,
//       providers: [
//         {
//           provide: 'REDIS1',
//           useFactory: () => new FooService(options.redis1.name),
//         },
//         {
//           provide: 'REDIS2',
//           useFactory: () => new FooService(options.redis2.name),
//         },
//       ],
//       exports: ['REDIS1', 'REDIS2'],
//     };
//   }
// }