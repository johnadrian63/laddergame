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
import { matchValueValidator } from "../../core/utilities/validator/match-value-validator";
import { validateFormFields } from "../../core/utilities/validator/validate-form-fields";
import { ChangePasswordService } from "./change-password.service";
import { HttpErrorResponseState } from "../../core/handler/http-error-response-state";

@Component({
    selector: "app-change-password",
    templateUrl: "./change-password.component.html",
    styleUrls: ["./change-password.component.scss"],
})
export class ChangePasswordComponent {
    @Input() accountId: number = 0;
    @Output() onClose: EventEmitter<boolean> = new EventEmitter<boolean>();
    @Output() onSave: EventEmitter<boolean> = new EventEmitter<boolean>();
    currentForm: FormGroup;
    passwordCurrent = new FormControl();
    passwordNew = new FormControl();
    passwordConfirm = new FormControl();

    constructor(
        private formBuilder: FormBuilder,
        private changePasswordService: ChangePasswordService
    ) {
        this.initializeForm();
    }

    private initializeForm(): void {
        const MIN_LENGTH_THRESHOLD = 2;
        const MIN_LENGTH_PASSWORD_THRESHOLD = 5;
        const MAX_LENGTH_THRESHOLD = 100;

        this.currentForm = this.formBuilder.group({
            passwordCurrent: this.passwordCurrent,
            passwordNew: this.passwordNew,
            passwordConfirm: this.passwordConfirm,
        });

        this.currentForm.controls["passwordCurrent"].setValidators([
            Validators.required,
            Validators.minLength(MIN_LENGTH_PASSWORD_THRESHOLD),
        ]);

        this.currentForm.controls["passwordNew"].setValidators([
            Validators.required,
            Validators.minLength(MIN_LENGTH_PASSWORD_THRESHOLD),
        ]);

        this.currentForm.controls["passwordConfirm"].setValidators([
            Validators.required,
            matchValueValidator("passwordNew", this.currentForm),
        ]);
    }

    getAccountId(): number {
        return this.accountId;
    }

    onSubmit(): void {
        if (!this.currentForm.valid) {
            validateFormFields(this.currentForm);
            return;
        }

        this.changePasswordService
            .save(this.getAccountId(), {
                oldPassword: this.passwordCurrent.value,
                newPassword: this.passwordNew.value,
            })
            .subscribe(
                () => {
                    this.onSave.emit(true);
                },
                () => {}
            );
    }

    isLoading(): boolean {
        return this.changePasswordService.isLoading();
    }

    hasError(): boolean {
        return this.changePasswordService.hasError();
    }

    getError(): HttpErrorResponseState {
        return this.changePasswordService.getError();
    }

    close(): void {
        this.onClose.emit(true);
    }
}
