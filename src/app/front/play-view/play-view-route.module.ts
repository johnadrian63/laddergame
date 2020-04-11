import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { PlayViewComponent } from "./play-view.component";
import { PlayViewListComponent } from "./play-view-list/play-view-list.component";
import { AuthGuardService } from "../../model/site/auth-guard.service";
const routes: Routes = [
    {
        path: "",
        redirectTo: "list",
        pathMatch: "full"
    },
    {
        path: "list",
        component: PlayViewListComponent,
        canActivate: [
            AuthGuardService
        ]
    },
    {
        path: "view/:hashKey",
        component: PlayViewComponent
    }
];
@NgModule({
  imports: [
    RouterModule.forChild(routes)
  ],
})
export class PlayViewRouteModule {}
