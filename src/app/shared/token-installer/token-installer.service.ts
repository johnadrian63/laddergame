import * as _ from "lodash";
import { Injectable } from "@angular/core";
import { Observable, of, from } from "rxjs";
import { 
    finalize, 
    map, 
    flatMap 
} from "rxjs/operators";
import { 
    ContentPurchaseAccessCodeModelService, 
    PostPurchaseAccessCode 
} from "../../model/content/content-purchase-access-code-model.service";

@Injectable()
export class TokenInstallerService {
    private installing: boolean = false;

    constructor(private contentPurchaseAccessCodeModelService: ContentPurchaseAccessCodeModelService) {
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

    purchaseAccessCode(params: PostPurchaseAccessCode): Observable<any> {
        this.setInstalling(true);
        return this.contentPurchaseAccessCodeModelService
            .purchaseAccessCode(params)
            .pipe(
                finalize(() => {
                    this.setInstalling(false);
                })
            );
    }
}

















