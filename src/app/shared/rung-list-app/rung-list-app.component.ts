import { 
  Component, 
  ElementRef, 
  ViewChild, 
  OnInit, 
  Input,
  Output,
  EventEmitter,
} from "@angular/core";
import { RungListAppService } from "./rung-list-app.service";
import { Rung } from "../../model/types/rung";
import { NgbModal, ModalDismissReasons } from "@ng-bootstrap/ng-bootstrap";
@Component({
    selector: "app-rung-list-app",
    templateUrl: "./rung-list-app.component.html",
    styleUrls: [
        "./rung-list-app.component.scss"
    ],
})
export class RungListAppComponent {
    @ViewChild("deleteConfirmModal", {static: false}) deleteConfirmModal: NgbModal;
    @Input() accountId: number;
    @Output() onNavigatePlay: EventEmitter<Rung> = new EventEmitter<Rung>();
    private currentRung: Rung;
    constructor(private rungListAppService: RungListAppService,
                private modalService: NgbModal) {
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
          .subscribe(() => {
          });
    }

    isInitialized(): boolean {
        return this.rungListAppService.isInitialized();
    }
    
    isErrorEmpty(): boolean {
        return this.rungListAppService.isErrorEmpty();
    }

    isErrorUnvailable(): boolean {
        return this.rungListAppService.isErrorUnvailable();
    }

    getCurrentList(): Rung[] {
        return this.rungListAppService.getCurrentList();
    }

    openDelete(rung: Rung): void {
        this.currentRung = rung;
        this.modalService.open(this.deleteConfirmModal, {
            centered: true,
            size: "sm"
        });
        console.log("ring", this.currentRung);
    }

    confirmDelete(): void {
        const params = {
            accountId: this.getAccountId(),
        };
        
        this.rungListAppService.remove(this.currentRung.rungId, params)
            .subscribe(() => {
                this.modalService.dismissAll();
                this.initialize();
            });
    }

    isLoadingDelete(): boolean {
        return this.rungListAppService.isLoadingDelete();
    }
}
