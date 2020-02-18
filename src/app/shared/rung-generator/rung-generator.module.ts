import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { RungGeneratorComponent } from "./rung-generator.component";

@NgModule({
    imports: [
        NgbModule,
        CommonModule,
        FormsModule,
    ],
    declarations: [
        RungGeneratorComponent
    ],
    exports: [
        RungGeneratorComponent
    ],
    bootstrap: [
        RungGeneratorComponent
    ]
})
export class RungGeneratorModule {}
