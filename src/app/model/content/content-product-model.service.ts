import { Injectable } from "@angular/core";
import { Observable, of } from "rxjs";
import { Ideogram } from "../types/ideogram";
import { ConnectionFactoryService } from "../../core/connection/connection-factory.service";
import { StorageCache } from "../../core/cache/storage-cache";
import { Product } from "../../model/types/product";
import { ProductCategory } from "../../model/types/product-category";

@Injectable({
    providedIn: "root"
})
export class ContentProductModelService {
    private productListCache = new StorageCache<Product[]>("ContentIdeogramModelService");
    private categoryListCache = new StorageCache<ProductCategory[]>("ContentIdeogramModelService");
    constructor(private connectionFactoryService: ConnectionFactoryService) {
    }

    getList(params: GetProduct, 
            refresh: boolean = false, 
            expiration: number = ConnectionFactoryService.CACHE_LIFETIME.content): Observable<Product[]> {

        let cacheKey = {
            ideogram: "productList"
        };
        return this.productListCache.getCache(cacheKey, () => {
            return this.getRawList(params);
        }, expiration, refresh);
    }

    getRawList(params: GetProduct): Observable<Product[]> {
        return this.connectionFactoryService
            .service("content")
            .setPath(`product`)
            .get(params);
    }

    getCategoyList(params: GetProductCategory, 
        refresh: boolean = false, 
        expiration: number = ConnectionFactoryService.CACHE_LIFETIME.content): Observable<ProductCategory[]> {

        let cacheKey = {
            ideogram: "productCategoryList"
        };
        return this.categoryListCache.getCache(cacheKey, () => {
            return this.getRawCategoyList(params);
        }, expiration, refresh);
    }

    getRawCategoyList(params: GetProductCategory): Observable<ProductCategory[]> {
        return this.connectionFactoryService
            .service("content")
            .setPath(`product/category`)
            .get(params);
    }

    deleteCache(): void {
        this.productListCache.destroy();
        this.categoryListCache.destroy();
    }
}


export class GetProduct {
    page?: number;
    pageSize?: number;
}

export class GetProductCategory {
    page?: number;
    pageSize?: number;
}




