import { BrowserModule } from "@angular/platform-browser";
import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";

const routes: Routes = [
  {
    path: "",
    loadChildren: "./about/about.module#AboutModule"
  },
  {
    path: "about",
    loadChildren: "./about/about.module#AboutModule"
  },
  {
    path: "setup",
    loadChildren: "./setup/setup.module#SetupModule"
  },
  {
    path: "play",
    loadChildren: "./play/play.module#PlayModule"
  },
  {
    path: "game",
    loadChildren: "./game/game.module#GameModule"
  },
  {
    path: "payment",
    loadChildren: "./payment/payment.module#PaymentModule"
  }
];

@NgModule({
  imports: [
    BrowserModule,
    RouterModule.forRoot(routes)
  ],
})
export class AppRouteModule {}
