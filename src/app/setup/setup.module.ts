import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { ColorPickerModule } from "ngx-color-picker";
import { SetupRouteModule } from "./setup-route.module";
import { SetupComponent } from "./setup.component";

@NgModule({
  declarations: [
    SetupComponent
  ],
  imports: [
    NgbModule,
    FormsModule,
    ColorPickerModule,
    SetupRouteModule
  ],
  providers: [
  ],
})
export class SetupModule {}
