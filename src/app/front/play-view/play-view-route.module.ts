import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { PlayViewComponent } from "./play-view.component";
import { PlayViewListComponent } from "./play-view-list/play-view-list.component";
const routes: Routes = [
    {
        path: "",
        redirectTo: "list",
        pathMatch: "full"
    },
    {
        path: "list",
        component: PlayViewListComponent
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
