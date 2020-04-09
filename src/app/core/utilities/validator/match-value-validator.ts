import { ValidatorFn, FormGroup, AbstractControl } from "@angular/forms";

export const matchValueValidator = (matchTo: string, formGroup: FormGroup): ValidatorFn => {
    return (control: AbstractControl): {[key: string]: any} | null => {
        const isMatched = formGroup.get(matchTo).value == control.value;
        return !isMatched ? {
            "matchValue": {
              value: control.value
            }
        } : null;
    };
};

