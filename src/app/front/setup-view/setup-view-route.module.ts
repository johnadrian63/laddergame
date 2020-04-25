import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { SetupViewComponent } from "./setup-view.component";
const routes: Routes = [
    { 
        path: "", 
        redirectTo: "new", 
        pathMatch: "full"
    },
    {
        path: "new",
        component: SetupViewComponent
    },
    {
      path: "edit/:hashKey",
      component: SetupViewComponent
    }
];
@NgModule({
  imports: [
    RouterModule.forChild(routes)
  ],
})
export class SetupViewRouteModule {}
