import { BrowserModule } from "@angular/platform-browser";
import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";

const routes: Routes = [
    {
        path: "",
        loadChildren: "./front/about-view/about-view.module#AboutViewModule"
    },
    {
        path: "about",
        loadChildren: "./front/about-view/about-view.module#AboutViewModule"
    },
    {
        path: "setup",
        loadChildren: "./front/setup-view/setup-view.module#SetupViewModule"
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
        loadChildren: "./front/purchase-view/purchase-view.module#PurchaseViewModule"
    },
    {
        path: "login",
        loadChildren: "./front/authentication-view/authentication-view.module#AuthenticationViewModule"
    },
    {
        path: "register",
        loadChildren: "./front/authentication-view/authentication-view.module#AuthenticationViewModule"
    }
];

@NgModule({
  imports: [
    BrowserModule,
    RouterModule.forRoot(routes)
  ],
})
export class AppRouteModule {}
