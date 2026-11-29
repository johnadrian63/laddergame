import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { GameStatusBadgeComponent } from "./game-status-badge.component";

@NgModule({
    imports: [
        NgbModule,
        FormsModule,
        CommonModule,
    ],
    declarations: [
        GameStatusBadgeComponent
    ],
    exports: [
        GameStatusBadgeComponent
    ] 
})
export class GameStatusBadgeModule {}
