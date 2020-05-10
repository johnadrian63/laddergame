import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { RungGeneratorViewComponent } from "./rung-generator-view.component";
const routes: Routes = [
    {
        path: "",
        component: RungGeneratorViewComponent
    }
];
@NgModule({
    imports: [
        RouterModule.forChild(routes)
    ],
})
export class RungGeneratorViewRouteModule {}
