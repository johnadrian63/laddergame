import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { ProductFormComponent } from "./product-form.component";
import { ProductFormService } from "./product-form.service";

@NgModule({
    imports: [
        NgbModule,
        FormsModule,
        CommonModule,
    ],
    declarations: [
        ProductFormComponent
    ],
    exports: [
        ProductFormComponent,
    ],
    providers: [
        ProductFormService,
    ],
})
export class ProductFormModule {}
