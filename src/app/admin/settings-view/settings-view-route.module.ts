import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { SettingsViewComponent } from "./settings-view.component";
import { SettingsUserListViewComponent } from "./settings-user-list-view/settings-user-list-view.component";
import { SettingsUserRoleViewComponent } from "./settings-user-role-view/settings-user-role-view.component";
import { SettingsSiteViewComponent } from "./settings-site-view/settings-site-view.component";
const routes: Routes = [
    {
      path: "",
      component: SettingsViewComponent,
      children: [
        {
            path: "",
            redirectTo: "manage-users"
        },
        {
            path: "manage-users",
            component: SettingsUserListViewComponent
        },
        {
            path: "manage-roles",
            component: SettingsUserRoleViewComponent
        },
        {
            path: "manage-site",
            component: SettingsSiteViewComponent
        }
      ]      
    }
];
@NgModule({
    imports: [
        RouterModule.forChild(routes)
    ],
})
export class SettingsViewRouteModule {}
