import { FormGroup, FormControl } from "@angular/forms";

export const validateFormFields = (formGroup: FormGroup): void => {
    Object.keys(formGroup.controls).forEach(field => {
        const control = formGroup.get(field);            
        if (control instanceof FormControl) {            
            control.markAsTouched({ onlySelf: true });
        } else if (control instanceof FormGroup) {       
            this.validateFormFields(control);           
        }
    });
};



