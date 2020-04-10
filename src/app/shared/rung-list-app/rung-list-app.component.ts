import { 
  Component, 
  ElementRef, 
  ViewChild, 
  OnInit, 
  Output,
  EventEmitter
} from "@angular/core";
import { RungListAppService } from "./rung-list-app.service";
import { Rung } from "../../model/types/rung";

@Component({
    selector: "app-rung-list-app",
    templateUrl: "./rung-list-app.component.html",
    styleUrls: [
        "./rung-list-app.component.scss"
    ]
})
export class RungListAppComponent {
    @Output() onNavigatePlay: EventEmitter<Rung> = new EventEmitter<Rung>();
    constructor(private rungListAppService: RungListAppService) {
    }

    ngOnInit() {
        this.initialize();
    }

    navigatePlay(rung: Rung): void {
        this.onNavigatePlay.emit(rung);
    }

    private initialize(): void {
        this.rungListAppService.getList(1)
          .subscribe();
    }

    getCurrentList(): Rung[] {
        return this.rungListAppService.getCurrentList();
    }
}
