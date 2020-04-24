import * as _ from "lodash";
import { 
  Component, 
  ElementRef, 
  ViewChild, 
  OnInit, 
  Input,
  Output,
  EventEmitter,
} from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { RungListAppService } from "./rung-list-app.service";
import { Rung } from "../../model/types/rung";
import { parseNumberFromObject } from "../../core/utilities/parser/parser";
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
    currentPage: number = 1;
    private pageSize: number = 15;
    private currentRung: Rung;
    constructor(private route: ActivatedRoute,
                private router: Router,
                private rungListAppService: RungListAppService,
                private modalService: NgbModal) {
        this.currentPage = parseNumberFromObject(this.route.snapshot.queryParams, "page", this.currentPage);
    }

    ngOnInit() {
        this.initialize();
        this.initializeSubscribers();
    }

    navigatePlay(rung: Rung): void {
        this.onNavigatePlay.emit(rung);
    }

    getAccountId(): number {
        return this.accountId;
    }

    private initialize(): void {
        let params = {
            page: this.currentPage,
            pageSize: this.pageSize
        };
        this.rungListAppService.getList(this.getAccountId(), params)
          .subscribe(() => {
          });
    }

    private initializeSubscribers(): void {
        this.route
            .queryParams
            .subscribe((params) => {
                this.currentPage = parseNumberFromObject(params, "page", 0);
                this.initialize();
            });

        this.rungListAppService
            .getListCount(this.getAccountId())
            .subscribe((count) => {
                console.log("count: ", count);
            });
    }

    isPaginationVisible(): boolean {
        return this.getCurrentCount() > this.getPageSize();
    }

    pageChange(page: number): void {
        this.currentPage = page;
        this.router.navigate(["/play/list"], {
            queryParams: {
                page: this.currentPage
            }
        });
    }

    getPageSize(): number {
        return this.pageSize;
    }

    getCurrentPage(): number {
        return this.currentPage;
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

    getCurrentCount(): number {
        return this.rungListAppService.getCurrentCount();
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

    isLoadingGet(): boolean {
        return this.rungListAppService.isLoadingGet();
    }
}
