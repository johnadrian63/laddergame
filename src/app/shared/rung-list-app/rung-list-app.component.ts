import { get, pick } from "lodash-es";
import {
    Component,
    ElementRef,
    ViewChild,
    OnInit,
    OnDestroy,
    Input,
    Output,
    EventEmitter,
} from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { NgbModal, ModalDismissReasons } from "@ng-bootstrap/ng-bootstrap";
import { RungListAppService } from "./rung-list-app.service";
import { Rung } from "../../model/types/rung";
import { parseNumberFromObject } from "../../core/utilities/parser/parser";
import {
    GetRungAccountParams,
    GetRungAccountCountParams,
} from "../../model/content/content-rung-model.service";
@Component({
    selector: "app-rung-list-app",
    templateUrl: "./rung-list-app.component.html",
    styleUrls: ["./rung-list-app.component.scss"],
})
export class RungListAppComponent implements OnInit, OnDestroy {
    @ViewChild("deleteConfirmModal", { static: false })
    deleteConfirmModal: NgbModal;
    @Input() accountId: number;
    @Output() onNavigatePlay: EventEmitter<Rung> = new EventEmitter<Rung>();
    @Output() onNavigateDetail: EventEmitter<Rung> = new EventEmitter<Rung>();
    currentPage: number = RungListAppService.DEFAULT_PAGE;
    search: string = "";
    private pageSize: number = RungListAppService.DEFAULT_PAGE_SIZE;
    private currentRung: Rung;
    constructor(
        private route: ActivatedRoute,
        private router: Router,
        private rungListAppService: RungListAppService,
        private modalService: NgbModal
    ) {
        this.currentPage = parseNumberFromObject(
            this.route.snapshot.queryParams,
            "page",
            this.currentPage
        );
        this.pageSize = parseNumberFromObject(
            this.route.snapshot.queryParams,
            "pageSize",
            this.pageSize
        );
        this.search = get(
            this.route.snapshot.queryParams,
            "search",
            this.search
        );
    }

    ngOnInit() {
        this.initializeSubscribers();
    }

    ngOnDestroy() {}

    navigatePlay(rung: Rung): void {
        this.onNavigatePlay.emit(rung);
    }

    navigateDetail(rung: Rung): void {
        this.onNavigateDetail.emit(rung);
    }

    getAccountId(): number {
        return this.accountId;
    }

    private initialize(): void {
        const params = this.rungListAppService.getCurentParams();
        this.rungListAppService
            .getList(this.getAccountId(), params)
            .subscribe(() => {});
    }

    private initializeSubscribers(): void {
        this.route.queryParams.subscribe((params) => {
            this.currentPage = parseNumberFromObject(
                params,
                "page",
                RungListAppService.DEFAULT_PAGE
            );
            this.pageSize = parseNumberFromObject(
                params,
                "pageSize",
                this.pageSize
            );
            this.search = get(params, "search", "");
            this.rungListAppService.updateParams(this.getCurrentParams());
            this.initialize();
        });

        this.initializeCount();
    }

    private initializeCount(): void {
        let params = pick(this.getCurrentParams(), ["search"]);
        this.rungListAppService
            .getListCount(this.getAccountId(), params)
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
            queryParams: this.rungListAppService.updateParams(
                this.getCurrentParams()
            ),
        });
    }

    selectPageSize(pageSize: number): void {
        this.currentPage = RungListAppService.DEFAULT_PAGE;
        this.pageSize = pageSize;
        this.router.navigate(["/play/list"], {
            queryParams: this.rungListAppService.updateParams(
                this.getCurrentParams()
            ),
        });
    }

    doSearch(): void {
        this.currentPage = RungListAppService.DEFAULT_PAGE;
        this.router.navigate(["/play/list"], {
            queryParams: this.rungListAppService.updateParams(
                this.getCurrentParams()
            ),
        });
        this.initializeCount();
    }

    doReset(): void {
        this.resetParams();
        this.router.navigate(["/play/list"], {
            queryParams: this.rungListAppService.updateParams(
                this.getCurrentParams()
            ),
        });
        this.initializeCount();
    }

    private resetParams(): void {
        this.currentPage = RungListAppService.DEFAULT_PAGE;
        this.pageSize = RungListAppService.DEFAULT_PAGE_SIZE;
        this.search = "";
    }

    private getCurrentParams(): GetRungAccountParams {
        return {
            page: this.getCurrentPage(),
            pageSize: this.getPageSize(),
            search: this.getSearch(),
        };
    }

    getPage(): number {
        return this.currentPage;
    }

    getPageSize(): number {
        return this.pageSize;
    }

    getCurrentPage(): number {
        return this.currentPage;
    }

    getSearch(): string {
        return this.search;
    }

    getMaxPage(): number {
        return Math.ceil(this.getCurrentCount() / this.getPageSize());
    }

    getPageSizes(): number[] {
        return this.rungListAppService.getPageSizes();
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

    getItemNumber(counter: number): number {
        return (this.getPage() - 1) * this.getPageSize() + counter;
    }

    openDelete(rung: Rung): void {
        this.currentRung = rung;
        this.modalService.open(this.deleteConfirmModal, {
            centered: true,
            size: "sm",
        });
        console.log("ring", this.currentRung);
    }

    confirmDelete(): void {
        const params = {
            accountId: this.getAccountId(),
        };

        this.rungListAppService
            .remove(this.currentRung.rungId, params)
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
