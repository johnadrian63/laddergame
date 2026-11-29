import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { StubRouteModule } from "./stub-route.module";
import { StubComponent } from "./stub.component";

@NgModule({
    imports: [
        NgbModule,
        FormsModule,
        CommonModule,
        StubRouteModule
    ],
    declarations: [
        StubComponent
    ],
    exports: [
        StubComponent
    ],
    providers: [
    ],
})
export class StubModule {}
