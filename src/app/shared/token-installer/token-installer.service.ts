import * as _ from "lodash";
import { Injectable } from "@angular/core";
import { Observable, of, from } from "rxjs";
import { map } from "rxjs/operators";
@Injectable()
export class TokenInstallerService {
    private installing: boolean = false;

    constructor() {
    }

    reset(): void {
        this.installing = false;
    }

    setInstalling(installing: boolean): void {
        this.installing = installing;
    }


    isInstalling(): boolean {
        return this.installing;
    }
}

















