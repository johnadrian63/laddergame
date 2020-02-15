import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { RungGeneratorService } from "./rung-generator.service";
import { RungGeneratorComponent } from "./rung-generator.component";

@NgModule({
    declarations: [
        RungGeneratorComponent
    ],
    imports: [
        NgbModule,
        CommonModule,
        FormsModule,
    ],
    exports: [
        RungGeneratorComponent
    ],
    providers: [
        RungGeneratorService
    ],
    bootstrap: [
        RungGeneratorComponent
    ]
})
export class RungGeneratorModule {}
