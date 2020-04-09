import * as _ from "lodash";
import { Component, ElementRef, ViewChild, Output, EventEmitter } from "@angular/core";
import { Validators, FormGroup, FormControl, FormBuilder } from "@angular/forms";
import { finalize, map } from "rxjs/operators";
import { CookieService } from "ngx-cookie-service";
import { AuthenticationAppService } from "../authentication-app.service";
import { AuthenticationLoginResponse } from "../authentication-adapter/authentication-response";
import { AuthenticationAdapterService } from "../authentication-adapter/authentication-adapter.service";
import { ConnectionFactoryService } from "../../../core/connection/connection-factory.service";
import { IdentityService } from "../../../model/site/identity.service";
@Component({
    selector: "app-authentication-login-app",
    templateUrl: "./authentication-login-app.component.html",
    styleUrls: [
        "../authentication-app.component.scss",
        "./authentication-login-app.component.scss"
    ]
})
export class AuthenticationLoginAppComponent {
    @Output() onAuthenticate: EventEmitter<boolean> = new EventEmitter<boolean>();
    currentForm: FormGroup;
    email = new FormControl();
    password = new FormControl();

    private credentialsInvalid: boolean = false;
    constructor(private authenticationAppService: AuthenticationAppService,
                private authenticationAdapterService: AuthenticationAdapterService,
                private cookieService: CookieService,
                private identityService: IdentityService,
                private formBuilder: FormBuilder) {
        this.initializeForm();
    }

    private initializeForm(): void {
        const MIN_LENGTH_THRESHOLD = 2;
        const MIN_LENGTH_PASSWORD_THRESHOLD = 5;
        const MAX_LENGTH_THRESHOLD = 100;

        this.currentForm = this.formBuilder.group({
            email: this.email,
            password: this.password
        });

        this.currentForm.controls["email"].setValidators([
            Validators.required,
            Validators.email
        ]);

        this.currentForm.controls["password"].setValidators([
            Validators.required
        ]);
    }

    onSubmit(): void {
        this.setCredentialInvalid(false);
        if (!this.currentForm.valid) {
            this.validateFormFields(this.currentForm);
            return;
        }
        this.login();
    }
    
    isCredentialsInvalid(): boolean {
        return this.credentialsInvalid;
    }

    setCredentialInvalid(invalid: boolean): boolean {
        return this.credentialsInvalid = invalid;
    }

    isLoading(): boolean {
        return this.authenticationAppService.isLoading();
    }

    private login(): void {
        this.authenticationAppService.setLoading(true);
        this.loginEmail();
    }

    private loginEmail(): void {
        const requestData = {
            email: this.email.value,
            password: this.password.value
        };
        this.authenticationAdapterService
            .login(AuthenticationAdapterService.TYPE_EMAIL, requestData)
            .pipe(
                map((response: AuthenticationLoginResponse) => {
                    this.cookieService.set("accessToken", _.get(response, "accessToken"));
                    return response;
                }),                
                finalize(() => {
                this.authenticationAppService.setLoading(false);
            }))
            .subscribe(() => {
                this.onAuthenticate.emit(true);
                this.identityService.initialize();
            }, error => {
                this.onAuthenticate.emit(false);
                this.setCredentialInvalid(true);
                console.log("LOGIN ERROR: ", error);
            });
    }
    
    private validateFormFields(formGroup: FormGroup): void {
        Object.keys(formGroup.controls).forEach(field => {
            const control = formGroup.get(field);            
            if (control instanceof FormControl) {            
                control.markAsTouched({ onlySelf: true });
            } else if (control instanceof FormGroup) {       
                this.validateFormFields(control);           
            }
        });
    }

    gotoRegister(): void {
        this.authenticationAppService.setAuthTypeRegister();
    }
}
