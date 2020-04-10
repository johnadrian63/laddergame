import { Injectable } from "@angular/core";
import { Observable, of } from "rxjs";
import { IdentityAccount } from "../types/identity-account";
import { Rung, LegRungMatch } from "../types/rung";
import { ConnectionFactoryService } from "../../core/connection/connection-factory.service";

@Injectable()
export class ContentRungModelService {
    constructor(private connectionFactoryService: ConnectionFactoryService) {
    }

    get(rungId: number): Observable<Rung> {
        return this.connectionFactoryService
            .service("content")
            .setPath(`rung/${rungId}`)
            .get({});
    }

    getList(accountId: number): Observable<Rung[]> {
        return this.connectionFactoryService
            .service("content")
            .setPath(`rung/account/${accountId}`)
            .get({});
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


