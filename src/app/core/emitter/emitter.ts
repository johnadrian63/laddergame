import * as _ from "lodash";
import { Dictionary } from "lodash";
import { Subscription, Subject, BehaviorSubject, ReplaySubject } from "rxjs";

export class Emitter {
    static readonly TYPE_EMITTER = "emitter";
    static readonly TYPE_REPLAY = "replay";
    static readonly TYPE_BEHAVIOR = "behavior";
    protected observables: Dictionary<Subject<any>> = {};
    constructor(private type = Emitter.TYPE_EMITTER,
                private replayLength = 1) {
}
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
        switch (this.type) {
            case Emitter.TYPE_BEHAVIOR:
                return new BehaviorSubject(undefined);
            case Emitter.TYPE_REPLAY:
                return new ReplaySubject(this.replayLength);
            default:
                return new Subject();
        }
    }

    destroy(): void {
        _.map(this.observables, (observable) => {
            observable.unsubscribe();
        });
        this.observables = {};
    }
}