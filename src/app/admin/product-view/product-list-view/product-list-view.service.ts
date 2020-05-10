import * as _ from "lodash";
import { Injectable } from "@angular/core";
import { Observable, of, from, throwError } from "rxjs";
import { map, finalize, catchError } from "rxjs/operators";
import { ContentProductModelService, GetProduct } from "../../../model/content/content-product-model.service";
import { Product } from "../../../model/types/product";
@Injectable()
export class ProductListViewService {
    private loadingGet: boolean = true;
    private currentList: Product[];
    constructor(private contentProductModelService: ContentProductModelService) {
    }

    initialize(params: GetProduct): Observable<Product[]> {
        this.setLoadingGet(true);
        return this.contentProductModelService.getList(params)
            .pipe(
                finalize(() => {
                    this.setLoadingGet(false);
                }),
                map((currentList) => {
                    this.currentList = currentList;
                    return currentList;
                })
            );
    }

    getList(): Product[] {
        return this.currentList;
    }

    setLoadingGet(loading: boolean): void {
        this.loadingGet = loading;
    }

    isLoadingGet(): boolean {
        return this.loadingGet;
    }
}

















