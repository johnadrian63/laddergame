import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { SettingsViewRouteModule } from "./settings-view-route.module";
import { SettingsViewComponent } from "./settings-view.component";
import { SettingsUserListViewComponent } from "./settings-user-list-view/settings-user-list-view.component";
import { SettingsUserListViewService } from "./settings-user-list-view/settings-user-list-view.service";
import { SettingsSiteViewComponent } from "./settings-site-view/settings-site-view.component";
import { SettingsViewService } from "./settings-view.service";

@NgModule({
    imports: [
        NgbModule,
        FormsModule,
        CommonModule,
        RouterModule,
        SettingsViewRouteModule
    ],
    declarations: [
        SettingsViewComponent,
        SettingsUserListViewComponent,
        SettingsSiteViewComponent,
    ],
    exports: [
        SettingsViewComponent,
        SettingsUserListViewComponent,
        SettingsSiteViewComponent,
    ],
    providers: [
        SettingsViewService,
        SettingsUserListViewService
    ],
})
export class SettingsViewModule {}
