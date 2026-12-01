import { find } from "lodash-es";
import { Component, Input, Output, EventEmitter } from "@angular/core";
import { Ideogram } from "../../model/types/ideogram";
import { IdeogramPickerService } from "./ideogram-picker.service";

@Component({
    selector: "app-ideogram-picker",
    templateUrl: "./ideogram-picker.component.html",
    styleUrls: ["./ideogram-picker.component.scss"],
})
export class IdeogramPickerComponent {
    @Input() ideogramId!: number;
    @Output() ideogramIdChange = new EventEmitter<number>();
    currentIdeogram!: Ideogram;
    constructor(private ideogramPickerService: IdeogramPickerService) { }

    getList(): Ideogram[] | undefined {
        return this.ideogramPickerService.getCurrentList();
    }

    select(ideogram: Ideogram): void {
        this.currentIdeogram = ideogram;
        this.ideogramIdChange.emit(ideogram.ideogramId);
        console.log("IDEOGRAM", ideogram);
    }

    getCurrentIdeogram(): Ideogram {
        return find(this.getList(), (ideogramItem: Ideogram) => {
            return ideogramItem.ideogramId == this.ideogramId;
        });
    }
}
