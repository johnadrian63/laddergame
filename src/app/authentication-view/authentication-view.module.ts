import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { AuthenticationViewRouteModule } from "./authentication-view-route.module";
import { AuthenticationViewComponent } from "./authentication-view.component";

@NgModule({
  declarations: [
    AuthenticationViewComponent
  ],
  imports: [
    NgbModule,
    FormsModule,
    AuthenticationViewRouteModule
  ],
  providers: [
  ],
})
export class AuthenticationViewModule {}
