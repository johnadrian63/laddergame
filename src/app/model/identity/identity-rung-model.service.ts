import { Injectable } from "@angular/core";
import { Observable, of } from "rxjs";
import { IdentityAccount } from "../types/identity-account";
import { Rung, LegRungMatch } from "../types/rung";
import { ConnectionFactoryService } from "../../core/connection/connection-factory.service";

@Injectable({
    providedIn: "root"
})
export class IdentityRungModelService {
    constructor(private connectionFactoryService: ConnectionFactoryService) {
    }

    post(params: PostRungParams): Observable<Rung> {
        return this.connectionFactoryService
            .service("identity")
            .setPath("rung")
            .post({}, params);
    }

    postLeg(rungId: number, params: PostRungLegParams): Observable<Rung> {
        return this.connectionFactoryService
            .service("identity")
            .setPath(`rung/${rungId}/leg`)
            .post({}, params);
    }

    getList(accountId: number, params: object = {}): Observable<any> {
        return this.connectionFactoryService
            .service("identity")
            .setPath(`rung/${accountId}/leg`)
            .get({}, params);
    }
    
    remove(rungId: number, params: DeleteRungParams = {}): Observable<Rung> {
        return this.connectionFactoryService
            .service("identity")
            .setPath(`rung/${rungId}`)
            .delete(params, undefined);
    }

}

export class PostRungParams {
    accountId: number;
    description?: string;
    rungNodes: any[];
}

export class PostRungLegParams {
    legs?: LegRungMatch[];
}

export class DeleteRungParams {
    accountId?: number;
}

