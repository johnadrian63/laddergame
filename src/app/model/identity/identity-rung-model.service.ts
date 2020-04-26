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
    
    put(rungId: number, params: PutRungParams): Observable<Rung> {
        return this.connectionFactoryService
            .service("identity")
            .setPath(`rung/${rungId}`)
            .put({}, params);
    }

    postLeg(rungId: number, params: PostRungLegParams): Observable<Rung> {
        return this.connectionFactoryService
            .service("identity")
            .setPath(`rung/${rungId}/leg`)
            .post({}, params);
    }
    
    remove(rungId: number, params: DeleteRungParams = {}): Observable<Rung> {
        return this.connectionFactoryService
            .service("identity")
            .setPath(`rung/${rungId}`)
            .delete(params, undefined);
    }

    putLeg(rungId: number, params: PutRungLegParams): Observable<Rung> {
        return this.connectionFactoryService
            .service("identity")
            .setPath(`rung/${rungId}/leg`)
            .put({}, params);
    }
    
    removeLegs(rungId: number, params: DeleteRungLegParams): Observable<Rung> {
        return this.connectionFactoryService
            .service("identity")
            .setPath(`rung/${rungId}/leg`)
            .delete(params, undefined);
    }

    getList(accountId: number, params: object = {}): Observable<any> {
        return this.connectionFactoryService
            .service("identity")
            .setPath(`rung/${accountId}/leg`)
            .get({}, params);
    }
}

export class PostRungParams {
    accountId?: number;
    description?: string;
    rungNodes: any[];
}

export class PutRungParams extends PostRungParams {
}

export class PostRungLegParams {
    accountId?: number;
    legs?: LegRungMatch[];
}

export class PutRungLegParams extends PostRungLegParams {
}

export class DeleteRungLegParams {
    accountId?: number;
    legRungMatchIds?: string;
}

export class DeleteRungParams {
    accountId?: number;
}

