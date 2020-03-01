import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { StubRouteModule } from "./authentication-view-route.module";
import { AuthenticationViewComponent } from "./authentication-view.component";

@NgModule({
  declarations: [
    AuthenticationViewComponent
  ],
  imports: [
    NgbModule,
    FormsModule,
    StubRouteModule
  ],
  providers: [
  ],
})
export class AuthenticationViewModule {}
