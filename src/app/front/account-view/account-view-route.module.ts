import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { AccountViewComponent } from "./account-view.component";
import { AccountDetailViewComponent } from "./account-detail-view/account-detail-view.component";
import { AccountPurchaseViewComponent } from "./account-purchase-view/account-purchase-view.component";
import { AuthGuardService } from "../../model/site/auth-guard.service";

const routes: Routes = [
    {
      path: "",
      component: AccountViewComponent,
      canActivate: [
          AuthGuardService
      ],
      children: [
        {
            path: "",
            redirectTo: "detail"
        },
        {
            path: "detail",
            component: AccountDetailViewComponent
        },
        {
            path: "purchase",
            component: AccountPurchaseViewComponent,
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
