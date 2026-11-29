import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { RouterModule } from "@angular/router";
import { CommonModule } from "@angular/common";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { HeaderNavigationViewComponent } from "./header-navigation-view.component";

@NgModule({
    imports: [
        NgbModule,
        FormsModule,
        CommonModule,
        RouterModule
    ],
    declarations: [
        HeaderNavigationViewComponent
    ],
    exports: [
        HeaderNavigationViewComponent
    ]
})
export class HeaderNavigationViewModule {}
