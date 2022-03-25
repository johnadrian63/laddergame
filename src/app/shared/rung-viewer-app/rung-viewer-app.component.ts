import "../../../assets/scss/global/rung-viewer-app.scss";
import * as _ from "lodash";
import {
    Component,
    ElementRef,
    ViewChild,
    Input,
    OnInit,
    OnDestroy,
    TemplateRef,
} from "@angular/core";
import { Router } from "@angular/router";
import {
    NgbModal,
    NgbModalRef,
    NgbModalOptions,
    ModalDismissReasons,
} from "@ng-bootstrap/ng-bootstrap";
import { ContentRungModelService } from "../../model/content/content-rung-model.service.ts";
import { ContentTokenStateService } from "../../model/content/content-token-state.service.ts";
import { ProgressRungModelService } from "../../model/progress/progress-rung-model.service.ts";
import { Leg, RungContainer } from "../../shared/rung-generator/rung-util";
import { Rung, RungLegData } from "../../model/types/rung";
import { Token } from "../../model/types/token";
import { STATUS_TRUE } from "../../model/types/flag";
import { RungViewerAppService } from "./rung-viewer-app.service";

@Component({
    selector: "app-rung-viewer-app",
    templateUrl: "./rung-viewer-app.component.html",
    styleUrls: ["./rung-viewer-app.component.scss"],
})
export class RungViewerAppComponent implements OnInit, OnDestroy {
    @ViewChild("tokenListViewerContent", { static: false })
    @ViewChild("gameResultContent", { static: false })
    @ViewChild("buyWallContent", { static: false })
    buyWallContent: NgbModal;
    tokenListViewerContent: NgbModal;
    gameResultModal: NgbModal;
    @Input() rungId: number;
    @Input() hashKey: string;
    @Input() accountId: number;
    @Input() legs: Leg[] = [];
    @Input() rungs: RungContainer[];
    private rungLegData: RungLegData;
    private showRung: boolean = true;
    private tokenListViewerModalRef: NgbModalRef;
    private buyWallModalRef: NgbModalRef;
    private currentToken: Token;
    constructor(
        private rungViewerAppService: RungViewerAppService,
        private progressRungModelService: ProgressRungModelService,
        private contentRungModelService: ContentRungModelService,
        private contentTokenStateService: ContentTokenStateService,
        private router: Router,
        private modalService: NgbModal
    ) {}

    ngOnInit() {
        this.initialize();
    }

    ngOnDestroy() {}

    private initialize(): void {
        if (this.legs && this.rungs) {
            this.rungViewerAppService
                .initializeByRungs(this.legs, this.rungs)
                .subscribe();
            return;
        }
        this.rungViewerAppService
            .getData(this.getHashKey())
            .subscribe(() => {});
    }

    isInitialized(): boolean {
        return this.rungViewerAppService.isInitialized();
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

    getLegs(): Leg[] {
        return this.rungViewerAppService.getLegs();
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
        return !_.isUndefined(this.accountId);
    }

    isPlayed(): boolean {
        return this.rungViewerAppService.isPlayed();
    }

    goBack(): void {
        this.router.navigate(["/play/list"]);
    }

    openResult(): void {
        this.modalService.open(this.gameResultModal);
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
        return _.get(this.getCurrentToken(), "tokenId");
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
    }
}
