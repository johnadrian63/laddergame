import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { PaymentComponent } from "./payment.component";

const routes: Routes = [
  {
    path: "",
    component: PaymentComponent
  }
];
@NgModule({
  declarations: [
    PaymentComponent
  ],
  imports: [
    RouterModule.forChild(routes)
  ],
})
export class PaymentRouteModule {}
