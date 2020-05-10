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
            },
            {
                path: "login",
                loadChildren: "./authentication-view/authentication-view.module#AuthenticationViewModule"
            },
            {
                path: "rung-generator",
                loadChildren: "./rung-generator-view/rung-generator-view.module#RungGeneratorViewModule"
            },
            {
                path: "products",
                loadChildren: "./product-view/product-view.module#ProductViewModule"
            },
            {
                path: "settings",
                loadChildren: "./settings-view/settings-view.module#SettingsViewModule"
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
