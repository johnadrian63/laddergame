import { BrowserModule } from "@angular/platform-browser";
import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { InitializeGuardService } from "../model/site/initialize-guard.service";
const routes: Routes = [
    {
        path: "",
        canActivate: [InitializeGuardService],
        children: [
            {
                path: "",
                redirectTo: "about",
                pathMatch: "full",
            },
            {
                path: "about",
                loadChildren: "./about-view/about-view.module#AboutViewModule",
            },
            {
                path: "welcome",
                loadChildren: "./about-view/about-view.module#AboutViewModule",
            },
            {
                path: "setup",
                loadChildren: "./setup-view/setup-view.module#SetupViewModule",
            },
            {
                path: "play",
                loadChildren: "./demo-view/demo-view.module#DemoViewModule",
                // loadChildren: "./play-view/play-view.module#PlayViewModule",
            },
            {
                path: "game",
                loadChildren: "./game-view/game-view.module#GameViewModule",
            },
            {
                path: "friends",
                loadChildren:
                    "./participant-view/participant-view.module#ParticipantViewModule",
            },
            {
                path: "purchase",
                loadChildren:
                    "./purchase-view/purchase-view.module#PurchaseViewModule",
            },
            {
                path: "account",
                loadChildren:
                    "./account-view/account-view.module#AccountViewModule",
            },
            {
                path: "demo",
                loadChildren: "./demo-view/demo-view.module#DemoViewModule",
            },
        ],
    },
];

@NgModule({
    imports: [BrowserModule, RouterModule.forRoot(routes)],
})
export class AppRouteModule {}
