import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { PlayViewComponent } from "./play-view.component";
import { PlayListViewComponent } from "./play-list-view/play-list-view.component";
import { PlayDetailViewComponent } from "./play-detail-view/play-detail-view.component";
import { AuthGuardService } from "../../model/site/auth-guard.service";
const routes: Routes = [
    {
        path: "",
        redirectTo: "list",
        pathMatch: "full"
    },
    {
        path: "list",
        component: PlayListViewComponent,
        canActivate: [
            AuthGuardService
        ]
    },
    {
        path: "detail/:hashKey",
        component: PlayDetailViewComponent,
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
