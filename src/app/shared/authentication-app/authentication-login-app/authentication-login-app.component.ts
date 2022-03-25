import { isUndefined } from "lodash-es";
import {
    Component,
    ElementRef,
    ViewChild,
    Input,
    Output,
    EventEmitter,
} from "@angular/core";
import {
    Validators,
    FormGroup,
    FormControl,
    FormBuilder,
} from "@angular/forms";
import { HttpErrorResponse } from "@angular/common/http";
import { finalize, map } from "rxjs/operators";
import { CookieService } from "ngx-cookie-service";
import { AuthenticationAppService } from "../authentication-app.service";
import { AuthenticationAdapterService } from "../authentication-adapter/authentication-adapter.service";
import { ConnectionFactoryService } from "../../../core/connection/connection-factory.service";
import { validateFormFields } from "../../../core/utilities/validator/validate-form-fields";
import { HttpErrorResponseState } from "../../../core/handler/http-error-response-state";

@Component({
    selector: "app-authentication-login-app",
    templateUrl: "./authentication-login-app.component.html",
    styleUrls: [
        "../authentication-app.component.scss",
        "./authentication-login-app.component.scss",
    ],
})
export class AuthenticationLoginAppComponent {
    @Output() onAuthenticate: EventEmitter<boolean> =
        new EventEmitter<boolean>();
    @Input() showCallToAction: boolean = true;
    currentForm: FormGroup;
    email = new FormControl();
    password = new FormControl();
    private error: HttpErrorResponseState;
    private credentialsInvalid: boolean = false;
    constructor(
        private authenticationAppService: AuthenticationAppService,
        private authenticationAdapterService: AuthenticationAdapterService,
        private cookieService: CookieService,
        private formBuilder: FormBuilder
    ) {
        this.initializeForm();
    }

    private initializeForm(): void {
        const MIN_LENGTH_THRESHOLD = 2;
        const MIN_LENGTH_PASSWORD_THRESHOLD = 5;
        const MAX_LENGTH_THRESHOLD = 100;

        this.currentForm = this.formBuilder.group({
            email: this.email,
            password: this.password,
        });

        this.currentForm.controls["email"].setValidators([
            Validators.required,
            Validators.email,
        ]);

        this.currentForm.controls["password"].setValidators([
            Validators.required,
        ]);
    }

    onSubmit(): void {
        this.setError(undefined);
        if (!this.currentForm.valid) {
            validateFormFields(this.currentForm);
            return;
        }
        this.login();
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
            password: this.password.value,
        };
        this.authenticationAdapterService
            .login(AuthenticationAdapterService.TYPE_EMAIL, requestData)
            .pipe(
                finalize(() => {
                    this.authenticationAppService.setLoading(false);
                })
            )
            .subscribe(
                () => {
                    this.onAuthenticate.emit(true);
                },
                (error) => {
                    this.setError(error);
                    this.onAuthenticate.emit(false);
                    console.log("LOGIN ERROR: ", error);
                }
            );
    }

    private setError(error: HttpErrorResponse): void {
        this.error = new HttpErrorResponseState(error);
    }

    hasError(): boolean {
        return !isUndefined(this.error);
    }

    getError(): HttpErrorResponseState {
        return this.error;
    }

    shouldShowCallToAction(): boolean {
        return this.showCallToAction;
    }

    gotoRegister(): void {
        this.authenticationAppService.setAuthTypeRegister();
    }
}
