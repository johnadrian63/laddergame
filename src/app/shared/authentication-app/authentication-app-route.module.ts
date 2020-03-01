import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { AuthenticationAppComponent } from "./authentication-app.component";
const routes: Routes = [
  {
    path: "",
    component: AuthenticationAppComponent
  }
];
@NgModule({
  imports: [
    RouterModule.forChild(routes)
  ],
})
export class AuthenticationAppRouteModule {}
