import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { BuyWallComponent } from "./buy-wall.component";
import { BuyWallService } from "./buy-wall.service";

@NgModule({
    imports: [
        NgbModule,
        FormsModule,
        CommonModule,
    ],
    declarations: [
        BuyWallComponent
    ],
    exports: [
        BuyWallComponent
    ],
    providers: [
        BuyWallService
    ]
})
export class BuyWallModule {}
