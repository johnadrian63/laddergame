import { ErrorList } from "./error-list";
export class Account {
    accountId?: string;
    firstName?: string;
    lastName?: string;
    email?: string;
    password?: string;
    dateCreated?: string;
    message?: any;
}

 
export class AuthenticationErrorResponse {
    [key: string]: string[];
}

export class AccountLogin {
    accessToken?: string;
    tokenType?: string;
    token?: string;
    errors?: ErrorList[];
}




