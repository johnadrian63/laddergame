import { NgModule } from "@angular/core";
import { ConnectionModule } from "../../core/connection/connection.module";
import { IdentityAccountModelService } from "./identity-account-model.service";
import { IdentityRungModelService } from "./identity-rung-model.service";
@NgModule({
    imports: [
        ConnectionModule
    ],
    providers: [
        IdentityAccountModelService,
        IdentityRungModelService,
    ],
})
export class IdentityModule {}
