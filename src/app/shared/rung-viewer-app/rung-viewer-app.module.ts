import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { CommonModule } from "@angular/common";
import { RungGeneratorModule } from "../rung-generator/rung-generator.module";
import { RungViewerAppComponent } from "./rung-viewer-app.component";
import { RungViewerAppService } from "./rung-viewer-app.service";

@NgModule({
  imports: [
      NgbModule,
      FormsModule,
      CommonModule,
      RungGeneratorModule,
  ],
  declarations: [
      RungViewerAppComponent
  ],
  exports: [
      RungViewerAppComponent
  ],
  providers: [
      RungViewerAppService
  ],
})
export class RungViewerAppModule {}
