import { Observable } from 'rxjs';
import { Account, AccountLogin } from "../../../model/types/account";
import { PostAccount, PostAccountLogin } from "../../../model/identity/identity-account-model.service";

export interface AuthenticationInterface {
    login(requestData: PostAccountLogin): Observable<AccountLogin>;
    register(requestData: PostAccount): Observable<Account>;
}