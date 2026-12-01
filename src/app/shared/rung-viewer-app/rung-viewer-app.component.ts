import "../../../assets/scss/global/rung-viewer-app.scss";
import { isUndefined } from "lodash-es";
import {
    Component,
    ViewChild,
    Input,
    OnInit,
    OnDestroy,
    Output,
    EventEmitter,
} from "@angular/core";
import {
    NgbModal,
} from "@ng-bootstrap/ng-bootstrap";
import { finalize } from "rxjs/operators";

import { Rung, RungLegData } from "../../model/types/rung";
import { RungViewerAppService } from "./rung-viewer-app.service";
import { Leg, RungContainer } from "../../shared/rung-generator/rung-util";
import { RungGeneratorService } from "./../rung-generator/rung-generator.service";

@Component({
    selector: "app-rung-viewer-app",
    templateUrl: "./rung-viewer-app.component.html",
    styleUrls: ["./rung-viewer-app.component.scss"],
})
export class RungViewerAppComponent implements OnInit, OnDestroy {
    @ViewChild("gameResultContent", { static: false })
    gameResultContent!: NgbModal;
    @Input() rungId!: number;
    @Input() hashKey!: string;
    @Input() accountId!: number;
    @Input() legs: Leg[] = [];
    @Input() rungs!: RungContainer[];
    @Output() onBack = new EventEmitter();
    @Output() onCompleted: EventEmitter<undefined> =
        new EventEmitter<undefined>();

    private showRung: boolean = true;
    private initialized: boolean = false;

    constructor(
        private rungViewerAppService: RungViewerAppService,
        private rungGeneratorService: RungGeneratorService,
        private modalService: NgbModal
    ) { }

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

    getRungLegData(): RungLegData | undefined {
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
        return this.getFilteredLegs()!.length > 0;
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
        this.play();
    }

    play(): void {
        this.rungGeneratorService.play();
        this.rungViewerAppService.setPlaying(true);
        this.rungViewerAppService.setCompleted(false);
    }
}
