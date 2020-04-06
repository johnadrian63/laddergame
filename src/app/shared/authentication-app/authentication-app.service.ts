import { Injectable } from "@angular/core";

@Injectable()
export class AuthenticationAppService {
    static readonly AUTH_TYPE_REGISTER = "register";
    static readonly AUTH_TYPE_LOGIN = "login";

    private authType: string = AuthenticationAppService.AUTH_TYPE_LOGIN;
    private loading: boolean = false;
    constructor() {
    }

    isAuthTypeLogin(): boolean {
        return this.authType == AuthenticationAppService.AUTH_TYPE_LOGIN;
    }

    isAuthTypeRegister(): boolean {
        return this.authType == AuthenticationAppService.AUTH_TYPE_REGISTER;
    }

    setAuthType(authType: string): void {
        this.authType = authType;
    }

    setAuthTypeRegister(): void {
        this.setAuthType(AuthenticationAppService.AUTH_TYPE_REGISTER);
    }
    
    setAuthTypeLogin(): void {
        this.setAuthType(AuthenticationAppService.AUTH_TYPE_LOGIN);
    }

    setLoading(loading: boolean): void {
        this.loading = loading;
    }

    isLoading(): boolean {
        return this.loading;
    }
}
