import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { ProductViewRouteModule } from "./product-view-route.module";
import { ProductViewComponent } from "./product-view.component";
import { ProductListViewComponent } from "./product-list-view/product-list-view.component";
import { ProductListViewService } from "./product-list-view/product-list-view.service";
import { ProductViewService } from "./product-view.service";
import { ProductFormModule } from "./product-form/product-form.module";

@NgModule({
    imports: [
        NgbModule,
        FormsModule,
        CommonModule,
        RouterModule,
        ProductViewRouteModule,
        ProductFormModule
    ],
    declarations: [
        ProductViewComponent,
        ProductListViewComponent
    ],
    exports: [
        ProductViewComponent,
        ProductListViewComponent
    ],
    providers: [
        ProductViewService,
        ProductListViewService,
    ],
})
export class ProductViewModule {}
