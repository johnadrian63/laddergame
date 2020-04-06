import * as _ from "lodash";
import { Dictionary } from "lodash";
import { Subscription, Subject, BehaviorSubject, ReplaySubject } from "rxjs";

export class Emitter {
    protected observables: Dictionary<Subject<any>> = {};
    
    publish(eventName: string, data: any): void {
        this.getObservable(eventName).next(data);
    }

    error(eventName: string, error?: any): void {
        this.getObservable(eventName).error(error);
    }

    subscribe(eventName: string, 
        successFunction: (data?) => void, 
        errorFunction: (error?) => void): Subscription {
        return this.getObservable(eventName)
            .subscribe(
            (data) => {
                successFunction(data);
            }, 
            (error) => {
                errorFunction(error);
            });
    }

    getObservable(eventName: string): Subject<any> {
        if (!this.observables[eventName]) {
            this.observables[eventName] = this.generateSubject();
        }

        return this.observables[eventName];
    }

    generateSubject(): Subject<any> {
        return new BehaviorSubject(undefined);
    }

    destroy(): void {
        _.map(this.observables, (observable) => {
            observable.unsubscribe();
        });
        this.observables = {};
    }
}