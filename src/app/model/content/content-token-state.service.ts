import { reduce, chain, get } from "lodash-es";
import { Injectable } from "@angular/core";
import { Observable, of } from "rxjs";
import { map, finalize } from "rxjs/operators";
import { Token } from "../types/token";
import { TokenListHistoryCount } from "../types/token-history";
import { ConnectionFactoryService } from "../../core/connection/connection-factory.service";
import {
    ContentPurchaseTokenModelService,
    GetTokenListParams,
    GetTokenListHistoryCountParams,
} from "./content-purchase-token-model.service";

@Injectable({
    providedIn: "root",
})
export class ContentTokenStateService {
    private tokens: Token[];
    private tokenCount: TokenCount;
    private tokenListHistoryCount: TokenListHistoryCount;
    private tokenListInitialized: boolean = false;
    private tokenListHistoryCountInitialized: boolean = false;
    constructor(
        private contentPurchaseTokenModelService: ContentPurchaseTokenModelService
    ) {}

    initializeTokenList(params: GetTokenListParams): Observable<Token[]> {
        this.tokens = undefined;
        this.setTokenListInitialize(false);
        return this.contentPurchaseTokenModelService.getTokenList(params).pipe(
            finalize(() => {
                this.setTokenListInitialize(true);
            }),
            map((tokens: Token[]) => {
                this.tokens = tokens;
                this.tokenCount = this.extractTokenCount(tokens);
                return tokens;
            })
        );
    }

    initializeTokenListHistoryCount(
        params: GetTokenListHistoryCountParams
    ): Observable<TokenListHistoryCount> {
        this.setTokenListHistoryCountInitialize(false);
        return this.contentPurchaseTokenModelService
            .geTokenListHistoryCount(params)
            .pipe(
                finalize(() => {
                    this.setTokenListHistoryCountInitialize(true);
                }),
                map((tokenListHistoryCount) => {
                    this.tokenListHistoryCount = tokenListHistoryCount;
                    return tokenListHistoryCount;
                })
            );
    }

    private extractTokenCount(tokens: Token[]): TokenCount {
        return reduce(
            tokens,
            (acc, token, key) => {
                const totalQuantity = acc.total + get(token, "quantity", 0);
                const totalUsed = acc.used + get(token, "used", 0);
                acc.total = totalQuantity;
                acc.used = totalQuantity - totalUsed;
                return acc;
            },
            new TokenCount()
        );
    }

    reset(): void {
        this.tokens = [];
        this.tokenCount = undefined;
        this.tokenListHistoryCount = undefined;
        this.tokenListInitialized = false;
        this.tokenListHistoryCountInitialized = false;
        this.contentPurchaseTokenModelService.deleteCache();
    }

    getLatestToken(): Token {
        return chain(this.getTokens())
            .filter((token: Token) => {
                return token.quantity > 0;
            })
            .head()
            .value();
    }

    getLatestTokenId(): number | undefined {
        return get(this.getLatestToken(), "tokenId");
    }

    setTokenListInitialize(initialized: boolean): void {
        this.tokenListInitialized = initialized;
    }

    isTokenListInitialized(): boolean {
        return this.tokenListInitialized;
    }

    setTokenListHistoryCountInitialize(initialized: boolean): void {
        this.tokenListHistoryCountInitialized = initialized;
    }

    isTokenListHistoryCountInitialized(): boolean {
        return this.tokenListHistoryCountInitialized;
    }

    getTokenListHistoryCount(): TokenListHistoryCount {
        return this.tokenListHistoryCount;
    }

    getTokens(): Token[] {
        return this.tokens;
    }

    getTotalTokens(): number {
        return get(this.getTokenListHistoryCount(), "total", 0);
    }

    getUsedTokens(): number {
        return get(this.getTokenListHistoryCount(), "used", 0);
    }

    getTotalRemainingTokens(): number {
        return this.getTotalTokens() - this.getUsedTokens();
    }

    getTokenCount(): TokenCount {
        return this.tokenCount;
    }

    hasAvailableTokens(): boolean {
        return this.getTotalRemainingTokens() > 0;
    }

    hasToken(): boolean {
        return this.getTotalTokens() > 0;
    }
}

export class TokenCount {
    total: number = 0;
    used: number = 0;
}
