import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { AccountListViewComponent } from "./account-list-view.component";
const routes: Routes = [
    {
        path: "",
        component: AccountListViewComponent
    }
];
@NgModule({
    imports: [
        RouterModule.forChild(routes)
    ],
})
export class AccountListViewRouteModule {}
