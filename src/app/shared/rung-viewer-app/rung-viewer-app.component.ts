import "../../../assets/scss/global/rung-viewer-app.scss";
import { isUndefined, get } from "lodash-es";
import {
    Component,
    ElementRef,
    ViewChild,
    Input,
    OnInit,
    OnDestroy,
    TemplateRef,
    Output,
    EventEmitter,
} from "@angular/core";
import { Router } from "@angular/router";
import {
    NgbModal,
    NgbModalRef,
    NgbModalOptions,
    ModalDismissReasons,
} from "@ng-bootstrap/ng-bootstrap";
import { ContentRungModelService } from "../../model/content/content-rung-model.service";
import { ContentTokenStateService } from "../../model/content/content-token-state.service";
import { ProgressRungModelService } from "../../model/progress/progress-rung-model.service";
import { Leg, RungContainer } from "../../shared/rung-generator/rung-util";
import { Rung, RungLegData } from "../../model/types/rung";
import { Token } from "../../model/types/token";
import { STATUS_TRUE } from "../../model/types/flag";
import { RungViewerAppService } from "./rung-viewer-app.service";
import { filter, finalize } from "rxjs/operators";
import { RungGeneratorService } from "./../rung-generator/rung-generator.service";

@Component({
    selector: "app-rung-viewer-app",
    templateUrl: "./rung-viewer-app.component.html",
    styleUrls: ["./rung-viewer-app.component.scss"],
})
export class RungViewerAppComponent implements OnInit, OnDestroy {
    @ViewChild("tokenListViewerContent", { static: false })
    tokenListViewerContent: NgbModal;
    @ViewChild("buyWallContent", { static: false })
    buyWallContent: NgbModal;
    @ViewChild("gameResultContent", { static: false })
    gameResultContent: NgbModal;
    @Input() rungId: number;
    @Input() hashKey: string;
    @Input() accountId: number;
    @Input() legs: Leg[] = [];
    @Input() rungs: RungContainer[];
    @Output() onBack = new EventEmitter();
    @Output() onCompleted: EventEmitter<undefined> =
        new EventEmitter<undefined>();
    private rungLegData: RungLegData;
    private showRung: boolean = true;
    private tokenListViewerModalRef: NgbModalRef;
    private buyWallModalRef: NgbModalRef;
    private currentToken: Token;
    private initialized: boolean = false;
    constructor(
        private rungViewerAppService: RungViewerAppService,
        private progressRungModelService: ProgressRungModelService,
        private contentRungModelService: ContentRungModelService,
        private contentTokenStateService: ContentTokenStateService,
        private rungGeneratorService: RungGeneratorService,
        private router: Router,
        private modalService: NgbModal
    ) {}

    ngOnInit() {
        this.initialize();
    }

    ngOnDestroy() {
        this.rungViewerAppService.setPlaying(false);
        this.rungViewerAppService.setCompleted(false);
    }

    private initialize(): void {
        if (this.legs && this.rungs) {
            this.rungViewerAppService
                .initializeByRungs(this.legs, this.rungs)
                .pipe(
                    finalize(() => {
                        this.setInitialized(true);
                    })
                )
                .subscribe();
            return;
        }
        this.rungViewerAppService
            .getData(this.getHashKey())
            .pipe(
                finalize(() => {
                    this.setInitialized(true);
                })
            )
            .subscribe();
    }

    setInitialized(initialized: boolean): void {
        this.initialized = initialized;
    }

    isInitialized(): boolean {
        return this.initialized;
    }

    isStarting(): boolean {
        return this.rungViewerAppService.isStarting();
    }

    hasRungLegData(): boolean {
        return this.rungViewerAppService.hasRungLegData();
    }

    isEmpty(): boolean {
        return this.rungViewerAppService.isEmpty();
    }

    isUnvailable(): boolean {
        return this.rungViewerAppService.isUnvailable();
    }

    getRungLegData(): RungLegData {
        return this.rungViewerAppService.getRungLegData();
    }

    getRung(): Rung {
        return this.rungViewerAppService.getRung();
    }

    getRungId(): number {
        return this.rungViewerAppService.getRungId();
    }

    getRungNodes(): RungContainer[] {
        return this.rungViewerAppService.getRungNodes();
    }

    getLegs(): Leg[] | undefined {
        return this.rungViewerAppService.getLegs();
    }

    getFilteredLegs(): Leg[] | undefined {
        return this.getLegs()?.filter((leg) => {
            return leg?.name || leg?.bet;
        });
    }

    hasAvailableLegs(): boolean {
        return this.getFilteredLegs()?.length > 0;
    }

    isStarted(): boolean {
        return this.rungViewerAppService.isStarted();
    }

    isCompleted(): boolean {
        return this.rungViewerAppService.isCompleted();
    }

    getHashKey(): string {
        return this.hashKey;
    }

    getAccountId(): number {
        return this.accountId;
    }

    shouldShowRung(): boolean {
        return this.showRung;
    }

    hasAccountId(): boolean {
        return !isUndefined(this.accountId);
    }

    isPlaying(): boolean {
        return this.rungViewerAppService.isPlaying();
    }

    goBack(): void {
        this.onBack.emit(undefined);
    }

    openResult(): void {
        this.modalService.open(this.gameResultContent, {
            centered: true,
        });
    }

    openTokenListViewer(): void {
        this.modalService.open(this.tokenListViewerContent, {
            centered: true,
        });
    }

    openBuyWall(): void {
        this.modalService.open(this.buyWallContent, {
            centered: true,
            size: "xs",
        });
    }

    onSelectToken(token: Token): void {
        this.currentToken = token;
    }

    getCurrentToken(): Token {
        return this.currentToken;
    }

    getCurrentTokenId(): number {
        return get(this.getCurrentToken(), "tokenId");
    }

    completed(): void {
        // this.openResult();
        this.onCompleted.emit();
        this.rungViewerAppService.setPlaying(false);
        this.rungViewerAppService.setCompleted(true);
        if (this.hasAvailableLegs()) {
            this.openResult();
        }
    }

    onPlay(): void {
        /*         if (
            !this.contentTokenStateService.hasAvailableTokens() &&
            !this.isPlayed()
        ) {
            this.openBuyWall();
            return;
        }

        if (!this.isPlayed()) {
            this.openTokenListViewer();
            return;
        } */
        this.play();
    }

    play(): void {
        this.rungGeneratorService.play();
        this.rungViewerAppService.setPlaying(true);
        this.rungViewerAppService.setCompleted(false);
    }
    /*     play(): void {
        const params = {
            accountId: this.getAccountId(),
            tokenId: this.getCurrentTokenId(),
        };
        this.modalService.dismissAll();
        this.rungViewerAppService
            .play(this.getRungId(), params)
            .subscribe(() => {
                this.contentTokenStateService.reset();
                this.contentTokenStateService
                    .initializeTokenListHistoryCount({
                        accountId: this.getAccountId(),
                    })
                    .subscribe();
            });
    } */
}
