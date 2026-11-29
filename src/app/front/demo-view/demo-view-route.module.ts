import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { DemoStartViewComponent } from "./demo-start-view/demo-start-view.component";
import { DemoViewComponent } from "./demo-view.component";

const routes: Routes = [
    {
        path: "",
        component: DemoViewComponent,
    },
    {
        path: "start",
        component: DemoStartViewComponent,
    },
];
@NgModule({
    imports: [RouterModule.forChild(routes)],
})
export class DemoViewRouteModule {}
