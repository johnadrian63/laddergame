import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { LoadingModule } from "../loading/loading.module";
import { TokenInstallerComponent } from "./token-installer.component";
import { TokenInstallerService } from "./token-installer.service";

@NgModule({
    imports: [
        NgbModule,
        FormsModule,
        CommonModule,
        LoadingModule
    ],
    declarations: [
        TokenInstallerComponent
    ],
    exports: [
        TokenInstallerComponent
    ],
    providers: [
        TokenInstallerService
    ]
})
export class TokenInstallerModule {}
