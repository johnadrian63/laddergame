import * as _ from "lodash";
import { Injectable } from "@angular/core";
import { Observable, of } from "rxjs";
import { map, finalize } from "rxjs/operators";
import { Token } from "../types/token";
import { ConnectionFactoryService } from "../../core/connection/connection-factory.service";
import { ContentPurchaseTokenModelService } from "./content-purchase-token-model.service";

@Injectable({
    providedIn: "root"
})
export class ContentTokenStateService {
    private tokens: Token[];
    private totalToken: number = 0;
    private tokenCount: TokenCount;
    private initialized: boolean = false;
    constructor(private contentPurchaseTokenModelService: ContentPurchaseTokenModelService) {
    }

    initializeTokenList(accountId: number): Observable<Token[]> {
        this.tokens = undefined;
        this.setInitialize(false);
        return this.contentPurchaseTokenModelService.getTokenList(accountId)
            .pipe(
                finalize(() => {
                    this.setInitialize(true);
                }),
                map((tokens: Token[]) => {
                    this.tokens = tokens;
                    this.tokenCount = this.extractTokenCount(tokens);
                    return tokens;
                })
            );
    }

    private extractTokenCount(tokens: Token[]): TokenCount {
        return  _.reduce(tokens, (acc, token, key) => {
            const totalQuantity = acc.total + _.get(token, "quantity", 0);
            const totalUsed = acc.used + _.get(token, "used", 0);
            acc.total = totalQuantity;
            acc.used = totalQuantity - totalUsed;
            return acc;
        }, new TokenCount());
    }

    getLatestToken(): Token {
        return _.chain(this.getTokens())
            .filter((token: Token) => {
                return token.quantity > 0;
            })
            .head()
            .value();
    }

    getLatestTokenId(): number | undefined {
        return _.get(this.getLatestToken(), "tokenId");
    }

    setInitialize(initialized: boolean): void {
        this.initialized = initialized;
    }

    isInitialize(): boolean {
        return this.initialized;
    }

    getTokens(): Token[] {
        return this.tokens;
    }
    
    getTotalTokens(): number {
        return _.get(this.getTokenCount(), "total");
    }

    getTotalRemainingTokens(): number {
        return _.get(this.getTokenCount(), "used");
    }

    getTokenCount(): TokenCount {
        return this.tokenCount;
    }

    hasToken(): boolean {
        return this.getTotalTokens() > 0;
    }
}

export class TokenCount {
    total: number = 0;
    used: number = 0;
}



