import * as _ from "lodash";
import { Injectable } from "@angular/core";
import { Observable, of, from, throwError } from "rxjs";
import { map, finalize, catchError } from "rxjs/operators";
import { ContentProductModelService, GetProductCategory } from "../../../model/content/content-product-model.service";
import { ProductCategory } from "../../../model/types/product-category";
@Injectable()
export class ProductFormService {
    private loadingGet: boolean = false;
    private loadingPost: boolean = false;
    private currentList: ProductCategory[];
    constructor(private contentProductModelService: ContentProductModelService) {
    }

    initializeCategoryList(params: GetProductCategory): Observable<ProductCategory[]> {
        this.setLoadingGet(true);
        return this.contentProductModelService.getCategoyList(params)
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

    getList(): ProductCategory[] {
        return this.currentList;
    }

    setLoadingGet(loading: boolean): void {
        this.loadingGet = loading;
    }

    isLoadingGet(): boolean {
        return this.loadingGet;
    }

    setLoadingPost(loading: boolean): void {
        this.loadingGet = loading;
    }

    isLoadingPost(): boolean {
        return this.loadingPost;
    }
}

















