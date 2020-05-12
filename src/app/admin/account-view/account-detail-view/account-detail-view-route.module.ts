import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { AccountDetailViewComponent } from "./account-detail-view.component";
const routes: Routes = [
    {
        path: "",
        component: AccountDetailViewComponent
    }
];
@NgModule({
    imports: [
        RouterModule.forChild(routes)
    ],
})
export class AccountDetailViewRouteModule {}
