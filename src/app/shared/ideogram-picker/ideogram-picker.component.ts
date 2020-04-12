import * as _ from "lodash";
import { 
    Component, 
    Input, 
    Output, 
    EventEmitter 
} from "@angular/core";
import { Ideogram, IDEOGRAMS } from "./ideogram-constant";
@Component({
    selector: "app-ideogram-picker",
    templateUrl: "./ideogram-picker.component.html",
    styleUrls: [
        "./ideogram-picker.component.scss"
    ]
})
export class IdeogramPickerComponent {
    @Input() ideogramId: number;
    @Output() ideogramIdChange = new EventEmitter<number>();
    private currentIdeogram: Ideogram;
    constructor() {

    }

    getList(): Ideogram[] {
        return IDEOGRAMS;
    }

    select(ideogram: Ideogram): void {
        this.currentIdeogram = ideogram;
        this.ideogramIdChange.emit(ideogram.ideogramId);
        console.log("IDEOGRAM", ideogram);
    } 
}



