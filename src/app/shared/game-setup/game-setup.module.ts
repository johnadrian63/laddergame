import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { ColorPickerModule } from "ngx-color-picker";
import { EmojiPickerModule } from "../emoji-picker/emoji-picker.module";
import { GameSetupService } from "./game-setup.service";
import { GameSetupStateService } from "./game-setup-state.service";
import { GameSetupDebugComponent } from "./game-setup-debug/game-setup-debug.component";
import { GameSetupComponent } from "./game-setup.component";
import { GameSetupLegComponent } from "./game-setup-leg/game-setup-leg.component";
import { GameSetupBetComponent } from "./game-setup-bet/game-setup-bet.component";
import { GameSetupRungComponent } from "./game-setup-rung/game-setup-rung.component";
import { GameSetupPreviewDetailsComponent } from "./game-setup-preview-details/game-setup-preview-details.component";
import { RungGeneratorModule } from "../rung-generator/rung-generator.module";
import { IdentityModule } from "../../model/identity/identity.module";
import { ContentModule } from "../../model/content/content.module";

@NgModule({
    imports: [
        NgbModule,
        CommonModule,
        FormsModule,
        ColorPickerModule,
        EmojiPickerModule,
        RungGeneratorModule,
        IdentityModule,
        ContentModule,
    ],
    declarations: [
        GameSetupComponent,
        GameSetupLegComponent,
        GameSetupBetComponent,
        GameSetupRungComponent,
        GameSetupDebugComponent,
        GameSetupPreviewDetailsComponent,
    ],
    exports: [
        GameSetupComponent,
        GameSetupLegComponent,
        GameSetupBetComponent,
        GameSetupRungComponent,
        GameSetupDebugComponent,
        GameSetupPreviewDetailsComponent,
    ],
    providers: [
        GameSetupService,
        GameSetupStateService
    ]
})
export class GameSetupModule {}
