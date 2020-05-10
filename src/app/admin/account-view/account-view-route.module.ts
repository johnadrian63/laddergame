import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { AccountViewComponent } from "./account-view.component";
import { AccountListViewComponent } from "./account-list-view/account-list-view.component";
import { AccountDetailViewComponent } from "./account-detail-view/account-detail-view.component";
const routes: Routes = [
    {
      path: "",
      component: AccountViewComponent,
      children: [
        {
            path: "",
            redirectTo: "list"
        },
        {
            path: "list",
            loadChildren: "./account-list-view/account-list-view.module#AccountListViewModule"
        },
        {
            path: "detail/:accountId",
            component: AccountDetailViewComponent
        }
      ]      
    }
];
@NgModule({
    imports: [
        RouterModule.forChild(routes)
    ],
})
export class AccountViewRouteModule {}
