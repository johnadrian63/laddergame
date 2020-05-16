import * as _ from "lodash";
import { HttpErrorResponse } from "@angular/common/http";
import { 
    OK,
    BAD_GATEWAY,
    GATEWAY_TIMEOUT,
    HTTP_VERSION_NOT_SUPPORTED,
    INTERNAL_SERVER_ERROR,
    BAD_REQUEST,
    FORBIDDEN,
    METHOD_NOT_ALLOWED,
    NOT_FOUND,
    UNAUTHORIZED    
} from "http-status-codes";
import { ErrorList } from "../../model/types/error-list";
export class HttpErrorResponseState {

    constructor(private error: HttpErrorResponse) {

    } 

    getErrorInstance(): HttpErrorResponse {
        return this.error;
    }

    getStatus(): number {
        return _.get(this.getErrorInstance(), "status");
    }

    isErrorNotFound(): boolean {
        return this.getStatus() == NOT_FOUND;
    }

    isErrorMethodNotAllowed(): boolean {
        return this.getStatus() == METHOD_NOT_ALLOWED;
    }

    isErrorForbidden(): boolean {
        return this.getStatus() == FORBIDDEN;
    }

    isErrorUnauthorized(): boolean {
        return this.getStatus() == UNAUTHORIZED;
    }

    isErrorInternalServer(): boolean {
        return this.getStatus() == INTERNAL_SERVER_ERROR;
    }

    isError5xx(): boolean {
        return this.getStatus() >= 500;
    }

    isError4xx(): boolean {
        return this.getStatus() >= 400 && !this.isError5xx();
    }

    getErrorList(): ErrorList[] {
        return _.get(this.getErrorInstance(), "error");
    }

}

