import { Observable } from 'rxjs';
import { AuthenticationRequest} from "./authentication-request";
import { AuthenticationResponse } from "./authentication-response";

export interface AuthenticationInterface {
    login(requestData: AuthenticationRequest): Observable<AuthenticationResponse>;
    register(requestData: AuthenticationRequest): Observable<AuthenticationResponse>;
}