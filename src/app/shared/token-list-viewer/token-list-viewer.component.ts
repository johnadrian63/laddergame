import { 
    Component, 
    ElementRef, 
    ViewChild, 
    Input, 
    Output, 
    OnInit, 
    OnDestroy, 
    EventEmitter 
} from "@angular/core";
import { ContentTokenStateService } from "../../model/content/content-token-state.service";
import { Token } from "../../model/types/token";
import { TokenListViewerService } from "./token-list-viewer.service";
import { HttpErrorResponseState } from "../../core/handler/http-error-response-state";

@Component({
    selector: "app-token-list-viewer",
    templateUrl: "./token-list-viewer.component.html",
    styleUrls: [
        "./token-list-viewer.component.scss"
    ]
})
export class TokenListViewerComponent implements OnInit, OnDestroy {    
    @Input() accountId: number;
    @Input() showSelector: boolean = false;
    @Output() onSelect: EventEmitter<Token> = new EventEmitter<Token>();
    constructor(private tokenListViewerService: TokenListViewerService) {
    }

    ngOnInit() {
        this.initialize();
    }

    ngOnDestroy() {
        this.tokenListViewerService.reset();
    }

    private initialize(): void {
        this.tokenListViewerService.initialize(this.getAccountId())
            .subscribe(() => {
            });
            
    }

    getTokens(): Token[] {
        return this.tokenListViewerService.getTokens();
    }

    hasTokens(): boolean {
        return this.tokenListViewerService.hasTokens();
    }

    isInitialized(): boolean {
        return this.tokenListViewerService.isInitialized();
    }

    getError(): HttpErrorResponseState {
        return this.tokenListViewerService.getError();
    }

    hasError(): boolean {
        return this.tokenListViewerService.hasError();
    }

    getAccountId(): number {
        return this.accountId;
    }

    shouldShowSelector(): boolean {
        return this.showSelector;
    }

    getName(token: Token): string {
        return `select-token-${token.tokenId}`;
    }

    select(token: Token): void {
        this.onSelect.emit(token);
    }

}


