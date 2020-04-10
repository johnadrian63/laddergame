import { Injectable } from "@angular/core";
import { Observable, of } from "rxjs";
import { IdentityAccount } from "../types/identity-account";
import { Rung, LegRungMatch } from "../types/rung";
import { ConnectionFactoryService } from "../../core/connection/connection-factory.service";

@Injectable()
export class IdentityRungModelService {
    constructor(private connectionFactoryService: ConnectionFactoryService) {
    }

    post(params: PostRungParams): Observable<IdentityAccount> {
        return this.connectionFactoryService
            .service("identity")
            .setPath("rung")
            .post({}, params);
    }

    postLeg(params: PostRungLegParams): Observable<void> {
        return this.connectionFactoryService
            .service("identity")
            .setPath(`rung/leg`)
            .post({}, params);
    }

}

export class PostRungParams {
    accountId: number;
    description?: string;
    rungNodes: any[];
}

export class PostRungLegParams {
    rungId: number;
    legs: LegRungMatch[];
}


