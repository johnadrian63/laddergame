export class AuthenticationResponse {
    accountId?: number;
    firstName?: string;
    lastName?: string;
    email?: string;
    dateCreated?: string;
}

export class AuthenticationErrorResponse {
    [key: string]: string[];
}

export class AuthenticationLoginResponse {
    accessToken?: string;
    tokenType?: string;
    token?: string;
    message?: string;
}




