import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { DemoViewComponent } from "./demo-view.component";

const routes: Routes = [
    {
        path: "",
        component: DemoViewComponent,
    },
];
@NgModule({
    imports: [RouterModule.forChild(routes)],
})
export class DemoViewRouteModule {}
