import "../../../assets/scss/global/rung-viewer-app.scss";
import * as _ from "lodash";
import { 
    Component, 
    ElementRef, 
    ViewChild, 
    Input,
    OnInit,
    TemplateRef
} from "@angular/core";
import { Router } from "@angular/router";
import { NgbModal, ModalDismissReasons } from "@ng-bootstrap/ng-bootstrap";
import { ContentRungModelService } from "../../model/content/content-rung-model.service.ts";
import { ProgressRungModelService } from "../../model/progress/progress-rung-model.service.ts";
import { Leg, RungContainer } from "../../shared/rung-generator/rung-util";
import { Rung, RungLegData } from "../../model/types/rung";
import { STATUS_TRUE } from "../../model/types/flag";
import { RungViewerAppService } from "./rung-viewer-app.service";

@Component({
    selector: "app-rung-viewer-app",
    templateUrl: "./rung-viewer-app.component.html",
    styleUrls: [
        "./rung-viewer-app.component.scss"
    ]
})
export class RungViewerAppComponent implements OnInit {
    @ViewChild("gameResultModal", {static: false}) gameResultModal: NgbModal;
    @Input() rungId: number;
    @Input() hashKey: string;
    @Input() accountId: number;
    private rungLegData: RungLegData;
    private showRung: boolean = true;
    constructor(private rungViewerAppService: RungViewerAppService,
                private progressRungModelService: ProgressRungModelService,
                private contentRungModelService: ContentRungModelService,
                private router: Router,
                private modalService: NgbModal) {
    }

    ngOnInit() {
        this.initialize();
    }

    private initialize(): void {
        this.rungViewerAppService.getData(this.getHashKey())
            .subscribe(() => {
                this.showRung = this.isCompleted() || this.isStarted();
            });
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
        return _.get(this.getRungLegData(), "rung");
    }

    getRungId(): number {
        return _.get(this.getRung(), "rungId");
    }

    getRungNodes(): RungContainer[] {
        return _.get(this.getRung(), "rungNodes");
    }
    
    getLegs(): Leg[] {
        return _.get(this.getRungLegData(), "legs", []);
    }

    getHashKey(): string {
        return this.hashKey;
    }

    getAccountId(): number {
        return this.accountId;
    }

    isStarted(): boolean {
        return this.getRung().completed != STATUS_TRUE && this.getRung().started == STATUS_TRUE;
    }

    isCompleted(): boolean {
        return this.getRung().completed == STATUS_TRUE;
    }

    shouldShowRung(): boolean {
        return this.showRung;
    }

    hasAccountId(): boolean {
        return !_.isUndefined(this.accountId);
    }

    goBack(): void {
        this.router.navigate(["/play/list"]);
    }

    openResult(): void {
        this.modalService.open(this.gameResultModal);
    }

    play(): void {
        const params = {
            accountId: this.getAccountId()
        };
        this.rungViewerAppService.play(this.getRungId(), params)
            .subscribe(() => {
                this.showRung = true;
            });
    }
}
