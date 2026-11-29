import { get } from "lodash-es";
import { Component, ElementRef, ViewChild, Input } from "@angular/core";
import { Rung } from "../../model/types/rung";
import { STATUS_TRUE, STATUS_FALSE } from "../../model/types/flag";

@Component({
    selector: "app-game-status-badge",
    templateUrl: "./game-status-badge.component.html",
    styleUrls: ["./game-status-badge.component.scss"],
})
export class GameStatusBadgeComponent {
    @Input() rung: Rung = new Rung();
    constructor() {}

    isReady(): boolean {
        return (
            this.getStatus("completed") == STATUS_FALSE &&
            this.getStatus("started") == STATUS_FALSE
        );
    }

    isStarted(): boolean {
        return (
            this.getStatus("completed") == STATUS_FALSE &&
            this.getStatus("started") == STATUS_TRUE
        );
    }

    isCompleted(): boolean {
        return (
            this.getStatus("completed") == STATUS_TRUE &&
            this.getStatus("started") == STATUS_TRUE
        );
    }

    private getStatus(key: string): number {
        return get(this.rung, key, STATUS_FALSE);
    }
}
