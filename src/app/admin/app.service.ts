import { Injectable } from "@angular/core";
import { Subscription } from "rxjs";
import { Emitter } from "../core/emitter/emitter";

@Injectable()
export class AppService {
    private emitter = new Emitter();
    private loading: boolean = true;
    constructor() {

    }

    setLoading(loading?: boolean): void {
        this.loading = loading;
    }

    isLoading(): boolean {
        return this.loading;
    }

    publish(eventName: string, data?: any): void {
        this.emitter.publish(eventName, data);
    }

    subscribe(eventName: string, successFn: (data?) => void, errorFn?: (e?) => void): Subscription {
        return this.emitter.subscribe(eventName, successFn, errorFn);
    }

    destroy(): void {
        this.emitter.destroy();
    }
}
