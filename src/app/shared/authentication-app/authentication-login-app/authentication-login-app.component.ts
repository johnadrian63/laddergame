import { ConnectionFactoryService } from '../../../core/connection/connection-factory.service';
import { Component, ElementRef, ViewChild } from "@angular/core";

@Component({
    selector: "app-authentication-login-app",
  templateUrl: "./authentication-login-app.component.html",
  styleUrls: [
    "./authentication-login-app.component.scss"
  ]
})
export class AuthenticationLoginAppComponent {
  constructor(private connectionFactoryService: ConnectionFactoryService) {
    this.connectionFactoryService
      .service("content")
      .setPath("account")
      .get(undefined)
      .subscribe((response) => {
          console.log("RESPONSE: ", response);
      });

      this.connectionFactoryService
      .service("content")
      .setPath(`account/1`)
      .post(undefined, {
        accountId: 1,
        firstName: "John Adrian"
      })
      .subscribe((response) => {
          console.log("RESPONSE: ", response);
      });
  }
}
