import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { ParticipantViewRouteModule } from "./participant-view-route.module";
import { ParticipantViewComponent } from "./participant-view.component";
import { ParticipantViewService } from "./participant-view.service";

@NgModule({
    imports: [
        NgbModule,
        FormsModule,
        CommonModule,
        ParticipantViewRouteModule
    ],
    declarations: [
        ParticipantViewComponent
    ],
    exports: [
        ParticipantViewComponent
    ],
    providers: [
        ParticipantViewService
    ],
})
export class ParticipantViewModule {}
