import * as _ from "lodash";
import { 
    Component, 
    ElementRef, 
    ViewChild,
    OnInit,
    OnDestroy
} from "@angular/core";
import { NgbModal, NgbModalRef, NgbModalOptions, ModalDismissReasons } from "@ng-bootstrap/ng-bootstrap";
import { ProductListViewService } from "./product-list-view.service";
import { Product } from "../../../model/types/product";

@Component({
    selector: "app-product-list-view",
    templateUrl: "./product-list-view.component.html",
    styleUrls: [
        "./product-list-view.component.scss"
    ]
})
export class ProductListViewComponent implements OnInit, OnDestroy {
    @ViewChild("newProductContent", {static: false}) newProductContent: NgbModal;
    constructor(private modalService: NgbModal,
                private productListViewService: ProductListViewService) {
    }

    ngOnInit() {
        this.initialize();
    }

    ngOnDestroy() {

    }

    private initialize(): void {
        this.productListViewService.initialize({})
            .subscribe();
    }

    getList(): Product[] {
        return this.productListViewService.getList();
    }

    openNewProduct(): void {
        this.modalService.open(this.newProductContent);
    }
}
