import { NgModule } from "@angular/core";
import { App } from "./app";
import { HttpClientModule } from "@angular/common/http";
import { appConfig } from "./app.config";

@NgModule ({

    declarations: [],
    imports: [HttpClientModule],
    providers: [Storage],
    bootstrap:[]
})

export class AppModule {

}