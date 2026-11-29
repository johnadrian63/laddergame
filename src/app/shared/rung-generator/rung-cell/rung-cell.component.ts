import { get } from "lodash-es";
import {
    Component,
    Input,
    OnInit,
    ChangeDetectionStrategy,
} from "@angular/core";
import { RungCell } from "../rung-util";

@Component({
    selector: "app-rung-cell",
    templateUrl: "./rung-cell.component.html",
    styleUrls: [
        "./rung-cell.component.scss",
        "./rung-cell-animation.component.scss",
    ],
    // changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RungCellComponent implements OnInit {
    @Input() cell: RungCell;
    @Input() showLabel: boolean = false;
    @Input() showRung: boolean = true;
    constructor() {}

    private initialize(): void {}

    getCell(): RungCell {
        return this.cell;
    }

    isOn(): boolean {
        return get(this.getCell(), "mode") && this.isShowRung();
    }

    getRow(): number {
        return get(this.getCell(), "row");
    }

    getColumn(): number {
        return get(this.getCell(), "column");
    }

    getLeftWidth(): string {
        return this.cell.left + "%";
    }

    getRightWidth(): string {
        return this.cell.right + "%";
    }

    borderRightColor(): string {
        return get(
            this.getCell(),
            "borderColorRight",
            get(this.getCell(), "borderColorRightBottom")
        );
    }

    borderLeftColor(): string {
        return get(
            this.getCell(),
            "borderColorLeft",
            get(this.getCell(), "borderColorLeftBottom")
        );
    }

    getLeftCounter(): number {
        return get(this.getCell(), "leftCounter");
    }

    getRightCounter(): number {
        return get(this.getCell(), "rightCounter");
    }

    getLeftHeight(): string {
        return this.cell.leftBottom + "%";
    }

    getRightHeight(): string {
        return this.cell.rightBottom + "%";
    }

    showLeft(): boolean {
        return this.cell.leftBottom > 0;
    }

    showRight(): boolean {
        return this.cell.rightBottom > 0;
    }

    isShowLabel(): boolean {
        return this.showLabel;
    }

    isShowRung(): boolean {
        return this.showRung;
    }

    ngOnInit() {
        this.initialize();
    }
}
