import * as _ from "lodash";
import { 
    Component, 
    ElementRef, 
    ViewChild,
    OnInit,
    OnDestroy
} from "@angular/core";
import { NgbModal, NgbModalRef, NgbModalOptions, ModalDismissReasons } from "@ng-bootstrap/ng-bootstrap";
import { ProductFormService } from "./product-form.service";
import { ProductCategory } from "../../../model/types/product-category";

@Component({
    selector: "app-product-form",
    templateUrl: "./product-form.component.html",
    styleUrls: [
        "./product-form.component.scss"
    ]
})
export class ProductFormComponent implements OnInit, OnDestroy {
    constructor(private productFormService: ProductFormService) {
    }

    ngOnInit() {
        this.initialize();
    }

    ngOnDestroy() {

    }

    private initialize(): void {
        this.productFormService.initializeCategoryList({})
            .subscribe();
    }

    getList(): ProductCategory[] {
        return this.productFormService.getList();
    }
}
