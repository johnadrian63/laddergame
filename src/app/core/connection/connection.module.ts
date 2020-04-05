import { NgModule } from "@angular/core";
import { HttpClientModule } from "@angular/common/http";
import { ConnectionFactoryService } from "./connection-factory.service";
@NgModule({
  imports: [
    HttpClientModule,
  ],
  exports: [
      HttpClientModule,
  ],
  providers: [
    ConnectionFactoryService
  ]
})
export class ConnectionModule { }
