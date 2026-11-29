import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { AccountViewRouteModule } from "./account-view-route.module";
import { AccountViewComponent } from "./account-view.component";
import { AccountViewService } from "./account-view.service";

@NgModule({
    imports: [
        NgbModule,
        FormsModule,
        CommonModule,
        RouterModule,
        AccountViewRouteModule,
    ],
    declarations: [
        AccountViewComponent,
    ],
    exports: [
        AccountViewComponent,
    ],
    providers: [
        AccountViewService,
    ],
})
export class AccountViewModule {}
