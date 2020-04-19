import * as _ from "lodash";
import { 
    Component, 
    Input, 
    OnInit, 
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
export class IdeogramDisplayComponent implements OnInit {
    @Input() ideogramId: number;
    private ideogram: Ideogram;
    constructor(private ideogramPickerService: IdeogramPickerService) {
        
    }

    ngOnInit() {
        this.initialize();
    }

    private initialize(): void {
        this.ideogram = _.find(this.getList(), (ideogramItem: Ideogram) => {
            return ideogramItem.ideogramId == this.ideogramId;
        });
    }

    getIdeogram(): Ideogram {
        return this.ideogram;
    }



    getList(): Ideogram[] {
        return this.ideogramPickerService.getCurrentList();
    }

}



