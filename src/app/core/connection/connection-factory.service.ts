import { SERVICE_URL } from "./service-url";
import { Injectable } from "@angular/core";
import { isEmpty, assign } from "lodash-es";
import { CookieService } from "ngx-cookie-service";
import { HttpClient, HttpResponse, HttpHeaders } from "@angular/common/http";
import { Observable, throwError } from "rxjs";
import { catchError } from "rxjs/operators";

@Injectable({
    providedIn: "root",
})
export class ConnectionFactoryService {
    static readonly ACCESS_TOKEN_KEY = "accessToken";
    static CACHE_LIFETIME = {
        content: 86400000,
        identity: 86400000,
    };

    constructor(
        private http: HttpClient,
        private cookieService: CookieService
    ) {}

    service(serviceUrl: string): BaseConnection {
        let baseServiceUrl = SERVICE_URL[serviceUrl];
        return new BaseConnection(
            this.http,
            baseServiceUrl,
            this.getAuthorizationAccessToken()
        );
    }

    getAuthorizationAccessToken(): string {
        return this.cookieService.get(
            ConnectionFactoryService.ACCESS_TOKEN_KEY
        );
    }
}

export const METHOD_GET = "GET";
export const METHOD_POST = "POST";
export const METHOD_PUT = "PUT";
export const METHOD_DELETE = "DELETE";

export class BaseConnection {
    private path: string = "";
    constructor(
        private http: HttpClient,
        private baseServiceUrl: string,
        private authorizationAccessToken: string
    ) {}

    setPath(path: string): BaseConnection {
        this.path = path;
        return this;
    }

    getServiceUrl(): string {
        return `${this.baseServiceUrl}/${this.path}`;
    }

    get(
        query?: object,
        postBody?: any,
        version?: string,
        additionalOptions?: object,
        additionalHeaders?: object
    ): Observable<any> {
        return this.request(
            METHOD_GET,
            this.getServiceUrl(),
            query,
            postBody,
            additionalOptions,
            additionalHeaders
        );
    }

    post(
        query?: object,
        postBody?: any,
        version?: string,
        additionalOptions?: object,
        additionalHeaders?: object
    ): Observable<any> {
        return this.request(
            METHOD_POST,
            this.getServiceUrl(),
            query,
            postBody,
            additionalOptions,
            additionalHeaders
        );
    }

    put(
        query?: object,
        postBody?: any,
        version?: string,
        additionalOptions?: object,
        additionalHeaders?: object
    ): Observable<any> {
        return this.request(
            METHOD_PUT,
            this.getServiceUrl(),
            query,
            postBody,
            additionalOptions,
            additionalHeaders
        );
    }

    delete(
        query?: object,
        postBody?: any,
        version?: string,
        additionalOptions?: object,
        additionalHeaders?: object
    ): Observable<any> {
        return this.request(
            METHOD_DELETE,
            this.getServiceUrl(),
            query,
            postBody,
            additionalOptions,
            additionalHeaders
        );
    }

    private getAuthorizationAccessToken(): string {
        return this.authorizationAccessToken;
    }

    private hasAuthorizationtAccessToken(): boolean {
        return !isEmpty(this.authorizationAccessToken);
    }

    private request(
        method: string,
        requestUrl: string,
        query?: object,
        postBody?: any,
        additionalHeaders?: object,
        additionalOptions?: object
    ): Observable<any> {
        let request;
        let headers = new HttpHeaders();

        if (this.hasAuthorizationtAccessToken()) {
            headers = headers.append(
                "Authorization",
                `Bearer ${this.getAuthorizationAccessToken()}`
            );
        }

        let options = assign(
            {
                params: query,
                headers: headers,
            },
            additionalOptions
        );

        switch (method) {
            case METHOD_GET:
                request = this.http.get(requestUrl, options);
                break;
            case METHOD_POST:
                request = this.http.post(requestUrl, postBody, options);
                break;
            case METHOD_PUT:
                request = this.http.put(requestUrl, postBody, options);
                break;
            case METHOD_DELETE:
                request = this.http.delete(requestUrl, options);
                break;
            default:
                return throwError("Invalid HTTP Verb");
        }

        return request.pipe(catchError((error) => this.handleError(error)));
    }

    private handleError(response: HttpResponse<any>): Observable<any> {
        return throwError(response);
    }
}
