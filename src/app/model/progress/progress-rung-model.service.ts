import { Injectable } from "@angular/core";
import { Observable, of } from "rxjs";
import { IdentityAccount } from "../types/identity-account";
import { Rung } from "../types/rung";
import { ConnectionFactoryService } from "../../core/connection/connection-factory.service";

@Injectable({
    providedIn: "root"
})
export class ProgressRungModelService {
    constructor(private connectionFactoryService: ConnectionFactoryService) {
    }

    postStarted(rungId: number, params: PostProgressRung): Observable<Rung> {
        return this.connectionFactoryService
            .service("progress")
            .setPath(`rung/${rungId}/start`)
            .post({}, params);
    }
    
    postCompleted(rungId: number, params: PostProgressRung): Observable<Rung> {
        return this.connectionFactoryService
            .service("progress")
            .setPath(`rung/${rungId}/complete`)
            .post({}, params);
    }
}

export class PostProgressRung {
    accountId?: number;
    tokenId: number;
}