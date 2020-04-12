import * as _ from "lodash";
import { 
    Component, 
    ElementRef, 
    ViewChild, 
    Input,
    OnInit
} from "@angular/core";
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
    @Input() rungId: number;
    @Input() hashKey: string;
    private rungLegData: RungLegData;
    constructor(private rungViewerAppService: RungViewerAppService) {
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

    getHashKey(): string {
        return this.hashKey;
    }
}
