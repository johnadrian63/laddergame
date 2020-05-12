import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { ChangePasswordComponent } from "./change-password.component";
import { ChangePasswordService } from "./change-password.service";
import { LoadingModule } from "../loading/loading.module";

@NgModule({
    imports: [
        NgbModule,
        FormsModule,
        ReactiveFormsModule,
        CommonModule,
        LoadingModule,
    ],
    declarations: [
        ChangePasswordComponent
    ],
    exports: [
        ChangePasswordComponent
    ],
    providers: [
        ChangePasswordService
    ],
})
export class ChangePasswordModule {}
