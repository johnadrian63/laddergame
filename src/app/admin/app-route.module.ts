import { BrowserModule } from "@angular/platform-browser";
import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { InitializeGuardService } from "../model/site/initialize-guard.service";
const routes: Routes = [
    {
        path: "",
        canActivate: [
            InitializeGuardService
        ],
        children: [
            {
                path: '',
                redirectTo: "dashboard",
                pathMatch: "full"
            },
            {
                path: "dashboard",
                loadChildren: "./dashboard-view/dashboard-view.module#DashboardViewModule"
            },
            {
                path: "account",
                loadChildren: "./account-view/account-view.module#AccountViewModule"
            }
        ]
    }
];

@NgModule({
  imports: [
    BrowserModule,
    RouterModule.forRoot(routes)
  ],
})
export class AppRouteModule {}
