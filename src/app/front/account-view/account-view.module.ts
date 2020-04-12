import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { AccountViewRouteModule } from "./account-view-route.module";
import { AccountViewComponent } from "./account-view.component";

@NgModule({
    imports: [
        NgbModule,
        CommonModule,
        FormsModule,
        AccountViewRouteModule,
    ],
    declarations: [
        AccountViewComponent
    ]
})
export class AccountViewModule {}
