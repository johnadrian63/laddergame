import { isUndefined, includes, get, pick } from "lodash-es";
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
import { finalize, flatMap } from "rxjs/operators";
import { AuthenticationAdapterService } from "../authentication-adapter/authentication-adapter.service";
import { AuthenticationAppService } from "../authentication-app.service";
import { matchValueValidator } from "../../../core/utilities/validator/match-value-validator";
import { validateFormFields } from "../../../core/utilities/validator/validate-form-fields";
import { Account } from "../../../model/types/account";
import { ErrorList } from "../../../model/types/error-list";
import { EMAIL_EXISTS } from "../../../core/constant/error-key";
import { HttpErrorResponseState } from "../../../core/handler/http-error-response-state";

@Component({
    selector: "app-authentication-register-app",
    templateUrl: "./authentication-register-app.component.html",
    styleUrls: [
        "../authentication-app.component.scss",
        "./authentication-register-app.component.scss",
    ],
})
export class AuthenticationRegisterAppComponent {
    @Input() showCallToAction: boolean = true;
    @Output() onAuthenticate: EventEmitter<boolean> =
        new EventEmitter<boolean>();
    currentForm: FormGroup;
    firstName = new FormControl();
    lastName = new FormControl();
    email = new FormControl();
    password = new FormControl();
    passwordConfirm = new FormControl();

    // private error: ErrorList[];
    private error: HttpErrorResponseState;
    constructor(
        private authenticationAppService: AuthenticationAppService,
        private authenticationAdapterService: AuthenticationAdapterService,
        private formBuilder: FormBuilder
    ) {
        this.initializeForm();
    }

    private initializeForm(): void {
        const MIN_LENGTH_THRESHOLD = 2;
        const MIN_LENGTH_PASSWORD_THRESHOLD = 5;
        const MAX_LENGTH_THRESHOLD = 100;

        this.currentForm = this.formBuilder.group({
            firstName: this.firstName,
            lastName: this.lastName,
            email: this.email,
            password: this.password,
            passwordConfirm: this.passwordConfirm,
        });

        this.currentForm.controls["firstName"].setValidators([
            Validators.required,
            Validators.minLength(MIN_LENGTH_THRESHOLD),
            Validators.maxLength(MAX_LENGTH_THRESHOLD),
        ]);

        this.currentForm.controls["lastName"].setValidators([
            Validators.required,
            Validators.minLength(MIN_LENGTH_THRESHOLD),
            Validators.maxLength(MAX_LENGTH_THRESHOLD),
        ]);

        this.currentForm.controls["email"].setValidators([
            Validators.required,
            Validators.email,
        ]);

        this.currentForm.controls["password"].setValidators([
            Validators.required,
            Validators.minLength(MIN_LENGTH_PASSWORD_THRESHOLD),
        ]);

        this.currentForm.controls["passwordConfirm"].setValidators([
            Validators.required,
            matchValueValidator("password", this.currentForm),
        ]);
    }

    gotoLogin(): void {
        this.authenticationAppService.setAuthTypeLogin();
    }

    onSubmit(): void {
        this.setError(undefined);
        if (!this.currentForm.valid) {
            validateFormFields(this.currentForm);
            return;
        }

        this.register();
    }

    isLoading(): boolean {
        return this.authenticationAppService.isLoading();
    }

    private register(): void {
        this.authenticationAppService.setLoading(true);
        this.registerEmail();
    }

    private registerEmail(): void {
        const registrationData = {
            firstName: this.firstName.value,
            lastName: this.lastName.value,
            email: this.email.value,
            password: this.password.value,
        };
        console.log("AUTHENTICATION DATA: ", registrationData);
        this.authenticationAdapterService
            .register(AuthenticationAdapterService.TYPE_EMAIL, registrationData)
            .pipe(
                finalize(() => {
                    this.authenticationAppService.setLoading(false);
                }),
                flatMap(() => {
                    const loginData = pick(registrationData, [
                        "email",
                        "password",
                    ]);
                    return this.authenticationAdapterService.login(
                        AuthenticationAdapterService.TYPE_EMAIL,
                        loginData
                    );
                })
            )
            .subscribe(
                () => {
                    this.onAuthenticate.emit(true);
                },
                (error) => {
                    this.onAuthenticate.emit(false);
                    this.setError(error);
                    console.log("LOGIN ERROR: ", this.getErrorList());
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

    getErrorList(): ErrorList[] {
        return this.hasError() && this.getError().getErrorList();
    }

    getEmailErrors(): string[] {
        return get(this.getErrorList(), "email");
    }

    isEmailTaken(): boolean {
        return includes(this.getEmailErrors(), EMAIL_EXISTS);
    }

    shouldShowCallToAction(): boolean {
        return this.showCallToAction;
    }
}
