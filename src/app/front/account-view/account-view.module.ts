import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { SiteModule } from "../../model/site/site.module";
import { AccountViewRouteModule } from "./account-view-route.module";
import { AccountViewComponent } from "./account-view.component";

@NgModule({
    imports: [
        NgbModule,
        CommonModule,
        FormsModule,
        SiteModule,
        AccountViewRouteModule,
    ],
    declarations: [
        AccountViewComponent
    ]
})
export class AccountViewModule {}
