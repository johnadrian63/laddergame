import { NgModule } from "@angular/core";
import { IdentityAccountModelService } from "./identity-account-model.service";
import { IdentityRungModelService } from "./identity-rung-model.service";
@NgModule({
    providers: [
        IdentityAccountModelService,
        IdentityRungModelService
    ],
})
export class IdentityModule {}
