import * as _ from "lodash";
import { 
    Component, 
    Input, 
    OnInit, 
    OnChanges,
    SimpleChanges,
    Output, 
    EventEmitter
} from "@angular/core";
import { Ideogram } from "../../../model/types/ideogram";
import { IdeogramPickerService } from "../ideogram-picker.service";

@Component({
    selector: "app-ideogram-display",
    templateUrl: "./ideogram-display.component.html",
    styleUrls: [
        "./ideogram-display.component.scss"
    ]
})
export class IdeogramDisplayComponent implements OnInit, OnChanges {
    @Input() ideogramId: number;
    private ideogram: Ideogram;
    constructor(private ideogramPickerService: IdeogramPickerService) {
        
    }

    ngOnInit() {
    }

    ngOnChanges(changes: SimpleChanges) {
    }

    getIdeogram(): Ideogram {
        return _.find(this.getList(), (ideogramItem: Ideogram) => {
            return ideogramItem.ideogramId == this.ideogramId;
        });;
    }

    getList(): Ideogram[] {
        return this.ideogramPickerService.getCurrentList();
    }
}



