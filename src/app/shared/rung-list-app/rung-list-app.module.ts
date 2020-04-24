import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { RouterModule } from "@angular/router";
import { CommonModule } from "@angular/common";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { RungListAppComponent } from "./rung-list-app.component";
import { RungListViewComponent } from "./rung-list-view/rung-list-view.component";
import { RungListAppService } from "./rung-list-app.service";

@NgModule({
    imports: [
        NgbModule,
        FormsModule,
        RouterModule,
        CommonModule,
    ],
    declarations: [
        RungListAppComponent,
        RungListViewComponent,
    ],
    providers: [
        RungListAppService
    ],
    exports: [
        RungListAppComponent,
        RungListViewComponent,
    ],
    bootstrap: [
        RungListAppComponent,
        RungListViewComponent,
    ]
})
export class RungListAppModule {}
