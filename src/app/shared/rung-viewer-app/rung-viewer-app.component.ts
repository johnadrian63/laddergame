import * as _ from "lodash";
import { 
    Component, 
    ElementRef, 
    ViewChild, 
    Input,
    OnInit
} from "@angular/core";
import { NgbModal, ModalDismissReasons } from "@ng-bootstrap/ng-bootstrap";
import { ContentRungModelService } from "../../model/content/content-rung-model.service.ts";
import { Leg, RungContainer } from "../../shared/rung-generator/rung-util";
import { Rung, RungLegData } from "../../model/types/rung";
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
    constructor(private rungViewerAppService: RungViewerAppService,
                private modalService: NgbModal) {
    }

    ngOnInit() {
        this.initialize();
    }

    private initialize(): void {
        this.rungViewerAppService.getData(this.getHashKey())
            .subscribe(() => {
            });
    }

    isInitialized(): boolean {
        return this.rungViewerAppService.isInitialized();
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

    getRungNodes(): RungContainer[] {
        return _.get(this.getRungLegData(), "rung.rungNodes");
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

    hasAccountId(): boolean {
        return !_.isUndefined(this.accountId);
    }
}
