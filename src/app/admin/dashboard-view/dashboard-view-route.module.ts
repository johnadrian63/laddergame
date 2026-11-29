import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { DashboardViewComponent } from "./dashboard-view.component";
import { AuthGuardService } from "../../model/site/auth-guard.service";
const routes: Routes = [
    {
        path: "",
        component: DashboardViewComponent,
        canActivate: [
            AuthGuardService
        ]
    }
];
@NgModule({
    imports: [
        RouterModule.forChild(routes)
    ],
})
export class DashboardViewRouteModule {}
