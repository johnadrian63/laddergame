import { BrowserModule } from "@angular/platform-browser";
import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";

const routes: Routes = [
    {
        path: "",
        children: [
            {
                path: "",
                redirectTo: "play",
                pathMatch: "full",
            },
            {
                path: "play",
                loadChildren: "./demo-view/demo-view.module#DemoViewModule",
            },
        ],
    },
];

@NgModule({
    imports: [BrowserModule, RouterModule.forRoot(routes)],
})
export class AppRouteModule { }
