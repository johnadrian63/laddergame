import { find } from "lodash-es";
import { Component, Input, } from "@angular/core";

import { Ideogram } from "../../../model/types/ideogram";
import { IdeogramPickerService } from "../ideogram-picker.service";

@Component({
    selector: "app-ideogram-display",
    templateUrl: "./ideogram-display.component.html",
    styleUrls: ["./ideogram-display.component.scss"],
})
export class IdeogramDisplayComponent {
    @Input() ideogramId!: number;

    constructor(private ideogramPickerService: IdeogramPickerService) { }

    getIdeogram(): Ideogram {
        return find(this.getList(), (ideogramItem: Ideogram) => {
            return ideogramItem.ideogramId == this.ideogramId;
        });
    }

    getList(): Ideogram[] {
        return this.ideogramPickerService.getCurrentList();
    }
}
