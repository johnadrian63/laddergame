import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { AuthenticationAppRouteModule } from "./authentication-app-route.module";
import { AuthenticationAppComponent } from "./authentication-app.component";
import { AuthenticationAppService } from "./authentication-app.service";

@NgModule({
  declarations: [
    AuthenticationAppComponent
  ],
  imports: [
    NgbModule,
    FormsModule,
    AuthenticationAppRouteModule
  ],
  providers: [
  ],
})
export class AuthenticationAppModule {}
