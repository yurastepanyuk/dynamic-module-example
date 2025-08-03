import { Injectable } from "@nestjs/common";
import { ConfigOptionsI } from "src/config/config.interface";


@Injectable()
export class FooService {

    private readonly config: ConfigOptionsI;

    constructor(options: ConfigOptionsI){
        this.config = options;
    }

    getInfo(){
        return `FooService from DynamicModule name ${this.config.name}`;
    }
}