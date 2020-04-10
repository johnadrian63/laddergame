import { NgModule } from "@angular/core";
import { ConnectionModule } from "../../core/connection/connection.module";
import { ContentRungModelService } from "./content-rung-model.service";
@NgModule({
    imports: [
        ConnectionModule
    ],
    providers: [
        ContentRungModelService
    ],
})
export class ContentModule {}
