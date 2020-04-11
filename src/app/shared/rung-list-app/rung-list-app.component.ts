import { 
  Component, 
  ElementRef, 
  ViewChild, 
  OnInit, 
  Input,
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
    @Input() accountId: number;
    @Output() onNavigatePlay: EventEmitter<Rung> = new EventEmitter<Rung>();
    constructor(private rungListAppService: RungListAppService) {
    }

    ngOnInit() {
        this.initialize();
    }

    navigatePlay(rung: Rung): void {
        this.onNavigatePlay.emit(rung);
    }

    getAccountId(): number {
        return this.accountId;
    }

    private initialize(): void {
        this.rungListAppService.getList(this.getAccountId())
          .subscribe();
    }

    isInitialized(): boolean {
        return this.rungListAppService.isInitialized();
    }

    getCurrentList(): Rung[] {
        return this.rungListAppService.getCurrentList();
    }
}
