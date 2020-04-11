import { NgModule } from "@angular/core";
import { IdentityModule } from "../identity/identity.module";
import { IdentityService } from "./identity.service";
import { AuthGuardService } from "./auth-guard.service";
@NgModule({
    imports: [
        IdentityModule
    ],
    providers: [
        IdentityService,
        AuthGuardService
    ],
})
export class SiteModule {}
