import * as _ from "lodash";
import { 
    Component, 
    ElementRef, 
    ViewChild,
    OnInit,
    OnDestroy 
} from "@angular/core";
import { Router } from "@angular/router";
import { Validators, FormGroup, FormControl, FormBuilder } from "@angular/forms";
import { NgbModal, NgbModalRef, NgbModalOptions, ModalDismissReasons } from "@ng-bootstrap/ng-bootstrap";
import { IdentityService } from "../../../model/site/identity.service";
import { Account } from "../../../model/types/account";
import { AccountDetailViewService } from "./account-detail-view.service";
@Component({
    selector: "app-account-detail-view",
    templateUrl: "./account-detail-view.component.html",
    styleUrls: [
        "./account-detail-view.component.scss"
    ]
})
export class AccountDetailViewComponent implements OnInit, OnDestroy {
    @ViewChild("changePasswordContent", {static: false}) changePasswordContent: NgbModal;

    currentForm: FormGroup;
    firstName = new FormControl();
    lastName = new FormControl();
    email = new FormControl();
    password = new FormControl();
    passwordConfirm = new FormControl();

    constructor(private accountDetailViewService: AccountDetailViewService,
                private identityService: IdentityService,
                private formBuilder: FormBuilder,
                private modalService: NgbModal,
                private router: Router) {
    }

    ngOnInit() {
        this.initialize();
        this.initializeForm();
    }

    ngOnDestroy() {
        this.accountDetailViewService.reset();
    }

    private initialize(): void {
        this.accountDetailViewService.initialize()
            .subscribe(() => {
                this.firstName.setValue(this.accountDetailViewService.getIdentity().firstName);
                this.lastName.setValue(this.accountDetailViewService.getIdentity().lastName);
            });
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
            Validators.maxLength(MAX_LENGTH_THRESHOLD)
        ]);

        this.currentForm.controls["lastName"].setValidators([
            Validators.required,
            Validators.minLength(MIN_LENGTH_THRESHOLD),
            Validators.maxLength(MAX_LENGTH_THRESHOLD)
        ]);

        // this.currentForm.controls["email"].setValidators([
        //     Validators.required,
        //     Validators.email
        // ]);

        // this.currentForm.controls["password"].setValidators([
        //     Validators.required,
        //     Validators.minLength(MIN_LENGTH_PASSWORD_THRESHOLD)
        // ]);

        // this.currentForm.controls["passwordConfirm"].setValidators([
        //     Validators.required,
        //     matchValueValidator("password", this.currentForm)
        // ]);
    }

    getIdentity(): Account {
        return this.accountDetailViewService.getIdentity();
    }


    setEdit(): void {
        this.accountDetailViewService.setEdit(true);
    }

    isEdit(): boolean {
        return this.accountDetailViewService.isEdit();
    }

    isLoading(): boolean {
        return this.accountDetailViewService.isLoading();
    }

    onSubmit(): void {
        if (!this.currentForm.valid) {
          this.validateFormFields(this.currentForm);
            return;
        }

        this.save();
    }

    save(): void {
        const params = {
            firstName: this.firstName.value,
            lastName: this.lastName.value,
        };
        this.accountDetailViewService.save(params)
            .subscribe(() => {

            });
    }

    openChangePassword(): void {
        this.modalService.open(this.changePasswordContent);
    }

    onCloseChangePassword(): void {
        this.modalService.dismissAll();
    }

    onChangePassword(): void {
        this.identityService.logout()
            .subscribe(() => {
                this.onCloseChangePassword();
                this.router.navigate(["/welcome"]);
            });
    }

    getAccountId(): number {
        return this.identityService.getAccountId();
    }

    hasError(): boolean {
        return this.accountDetailViewService.hasError();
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
}
