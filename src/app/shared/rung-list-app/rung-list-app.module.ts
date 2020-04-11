import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { RouterModule } from "@angular/router";
import { CommonModule } from "@angular/common";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { IdentityModule } from "../../model/identity/identity.module";
import { ContentModule } from "../../model/content/content.module";
import { RungListAppComponent } from "./rung-list-app.component";
import { RungListAppService } from "./rung-list-app.service";

@NgModule({
    imports: [
        NgbModule,
        FormsModule,
        RouterModule,
        IdentityModule,
        ContentModule,
        CommonModule,
    ],
    declarations: [
        RungListAppComponent
    ],
    providers: [
        RungListAppService
    ],
    exports: [
        RungListAppComponent
    ],
    bootstrap: [
        RungListAppComponent
    ]
})
export class RungListAppModule {}
