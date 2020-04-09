import { Injectable } from "@angular/core";
import { Observable, of } from "rxjs";
import { IdentityAccount } from "../types/identity-account";
import { LegRungMatch } from "../types/rung";
import { ConnectionFactoryService } from "../../core/connection/connection-factory.service";

@Injectable()
export class IdentityRungModelService {
    constructor(private ConnectionFactoryService: ConnectionFactoryService) {
    }

    post(params: PostRungParams): Observable<IdentityAccount> {
        return this.ConnectionFactoryService
            .service("identity")
            .setPath("rung")
            .post({}, params);
    }

    postLeg(params: PostRungLegParams): Observable<void> {
        return this.ConnectionFactoryService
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



