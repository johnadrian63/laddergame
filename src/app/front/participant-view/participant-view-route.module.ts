import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { ParticipantViewComponent } from "./participant-view.component";
const routes: Routes = [
    {
        path: "",
        component: ParticipantViewComponent
    }
];
@NgModule({
    imports: [
        RouterModule.forChild(routes)
    ],
})
export class ParticipantViewRouteModule {}
