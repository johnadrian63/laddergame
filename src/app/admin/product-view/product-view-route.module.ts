import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { ProductViewComponent } from "./product-view.component";
import { ProductListViewComponent } from "./product-list-view/product-list-view.component";
const routes: Routes = [
    {
      path: "",
      component: ProductListViewComponent,
      children: [
        {
            path: "",
            redirectTo: "list"
        },
        {
            path: "list",
            component: ProductListViewComponent
        }
      ]      
    }
];
@NgModule({
    imports: [
        RouterModule.forChild(routes)
    ],
})
export class ProductViewRouteModule {}
