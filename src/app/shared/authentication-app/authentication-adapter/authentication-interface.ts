import { Observable } from 'rxjs';
import { AuthenticationRequest} from "./authentication-request";
import { AuthenticationResponse, AuthenticationLoginResponse } from "./authentication-response";

export interface AuthenticationInterface {
    login(requestData: AuthenticationRequest): Observable<AuthenticationLoginResponse>;
    register(requestData: AuthenticationRequest): Observable<AuthenticationResponse>;
}