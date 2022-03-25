import { isUndefined, get } from "lodash-es";
import {
    Component,
    ElementRef,
    ViewChild,
    Input,
    OnInit,
    OnDestroy,
} from "@angular/core";
import { finalize } from "rxjs/operators";
import { Rung, RungLegData, LegRungMatch } from "../../../model/types/rung";
import { STATUS_TRUE } from "../../../model/types/flag";
import { RungListAppService } from "../rung-list-app.service";
import {
    ContentRungModelService,
    GetRungAccountParams,
    GetRungAccountCountParams,
} from "../../../model/content/content-rung-model.service";

@Component({
    selector: "app-rung-detail-app",
    templateUrl: "./rung-detail-app.component.html",
    styleUrls: ["./rung-detail-app.component.scss"],
})
export class RungDetailAppComponent implements OnInit, OnDestroy {
    @Input() hashKey: string;
    @Input() rungId: number;
    private rungLegData: RungLegData;
    private initialized: boolean = false;

    constructor(
        private rungListAppService: RungListAppService,
        private contentRungModelService: ContentRungModelService
    ) {}

    ngOnInit() {
        this.initialize();
    }

    private initialize(): void {
        this.initialized = false;
        this.rungLegData = undefined;
        this.contentRungModelService
            .getRungLegsDataByHashKey(this.getHashKey())
            .pipe(
                finalize(() => {
                    this.initialized = true;
                })
            )
            .subscribe((rungLegData) => {
                this.rungLegData = rungLegData;
            });
    }

    hasData(): boolean {
        return !isUndefined(this.rungLegData);
    }

    isInitialized(): boolean {
        return this.initialized;
    }

    getRung(): Rung {
        return get(this.rungLegData, "rung", []);
    }

    getLegs(): LegRungMatch[] {
        return get(this.rungLegData, "legs", []);
    }

    isStarted(): boolean {
        return get(this.getRung(), "started") == STATUS_TRUE;
    }

    ngOnDestroy() {}

    getHashKey(): string {
        return this.hashKey;
    }
}
