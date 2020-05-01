import { BrowserModule } from "@angular/platform-browser";
import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { InitializeGuardService } from "./model/site/initialize-guard.service";
const routes: Routes = [
    {
        path: "",
        canActivate: [
            InitializeGuardService
        ],
        children: [
            {
                path: '',
                redirectTo: "about",
                pathMatch: "full"
            },
            {
                path: "about",
                loadChildren: "./front/about-view/about-view.module#AboutViewModule"
            },
            {
                path: "welcome",
                loadChildren: "./front/about-view/about-view.module#AboutViewModule"
            },
            {
                path: "setup",
                loadChildren: "./front/setup-view/setup-view.module#SetupViewModule",
            },
            {
                path: "play",
                loadChildren: "./front/play-view/play-view.module#PlayViewModule"
            },
            {
                path: "game",
                loadChildren: "./front/game-view/game-view.module#GameViewModule"
            },
            {
                path: "purchase",
                loadChildren: "./front/purchase-view/purchase-view.module#PurchaseViewModule",
            },
            {
                path: "account",
                loadChildren: "./front/account-view/account-view.module#AccountViewModule"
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
