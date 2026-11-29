import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { LoadingModule } from "../loading/loading.module";
import { TokenListViewerComponent } from "./token-list-viewer.component";
import { TokenListViewerService } from "./token-list-viewer.service";

@NgModule({
    imports: [
        NgbModule,
        FormsModule,
        CommonModule,
        LoadingModule,
    ],
    declarations: [
        TokenListViewerComponent
    ],
    exports: [
        TokenListViewerComponent
    ],
    providers: [
        TokenListViewerService
    ],
})
export class TokenListViewerModule {}
