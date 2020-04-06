import { NgModule } from "@angular/core";
import { IdentityModule } from "../identity/identity.module";
import { IdentityService } from "./identity.service";
@NgModule({
    imports: [
        IdentityModule
    ],
    providers: [
        IdentityService
    ],
})
export class SiteModule {}
