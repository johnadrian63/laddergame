import { has, size, get } from "lodash-es";
import {
    Component,
    Input,
    OnInit,
    OnDestroy,
    OnChanges,
    SimpleChanges,
    EventEmitter,
    Output,
} from "@angular/core";
import { takeUntil } from "rxjs/operators";

import { Leg } from "./rung-util";
import { RungState } from "./rung-state";
import { RungContainer, MODE_ON } from "./rung-util";
import { RungGeneratorService } from "./rung-generator.service";
import { SubscriptionAbstract } from "../../core/subscription-abstract";

@Component({
    selector: "app-rung-generator",
    templateUrl: "./rung-generator.component.html",
    styleUrls: ["./rung-generator.component.scss"],
})
export class RungGeneratorComponent
    extends SubscriptionAbstract
    implements OnInit, OnChanges, OnDestroy {
    @Input() legs: Leg[] = [];
    @Input() rungs!: RungContainer[];
    @Input() showRung: boolean = true;
    @Input() showLegColor: boolean = true;
    @Output() onCompleted: EventEmitter<undefined> =
        new EventEmitter<undefined>();
    private totalLegs!: number;
    private totalRungs!: number;
    private rungState!: RungState;

    constructor(private rungGeneratorService: RungGeneratorService) {
        super();
    }

    ngOnInit() {
        this.initializeSubscribers();
    }

    ngOnChanges(changes: SimpleChanges) {
        if (
            has(changes, "rungs") &&
            changes.rungs.currentValue !== changes.rungs.previousValue
        ) {
            this.initialize();
        }
    }

    ngOnDestroy() {
        this.destroySubscriptions();
    }

    private initialize(): void {
        this.totalLegs = size(this.getLegs());
        this.totalRungs = size(this.getTotalRungs());
    }

    private onPlay(): void {
        this.start(0);
    }

    private start(counter: number): void {
        if (counter >= this.getTotalLegs()!) {
            this.onCompleted.emit(undefined);

            return;
        }
        this.rungState = new RungState(this.getRungs()!);
        const legs = this.getLegs();

        if (legs && !legs[counter]?.color) {
            legs[counter].color = this.getRandomColor();
        }
        this.rungState.setColor(legs![counter]?.color!);
        this.rungState.go(counter);
        this.rungState.onComplete(() => {
            this.legs[counter].finalBet =
                this.legs[this.rungState.getCurrentColumnIndex()!]?.bet;
            this.legs[counter].finalIdeogramId =
                this.legs[this.rungState.getCurrentColumnIndex()!]?.ideogramId;
            this.start(counter + 1);
        });
    }

    private getRandomColor(): string {
        const letters = "0123456789ABCDEF";
        let color = "#";

        for (var i = 0; i < 6; i++) {
            color += letters[Math.floor(Math.random() * 16)];
        }

        if (
            [
                "000000",
                "333333",
                "bb05ef",
                "394f68",
                "10061e",
                "270307",
                "982ae",
                "56d14",
                "ac4fe",
                "6606f",
                "daceb",
                "c73d0",
                "6fe749",
                "29364e",
                "1d0d36",
                "5444c",
                "d3170",
                "95b4e",
                "9acf5",
                "262A3E",
                "39253A",
            ].includes(color)
        ) {
            console.log("generate new color");
            return this.getRandomColor();
        }

        return color;
    }

    private initializeSubscribers(): void {
        this.rungGeneratorService
            .getObservable(RungGeneratorService.EVENT_PLAY)
            .pipe(takeUntil(this.getDestroyInterceptor()))
            .subscribe(() => {
                this.onPlay();
            });
    }

    isOn(row: number): boolean {
        return row === MODE_ON;
    }

    getRungs(): RungContainer[] | undefined {
        return this.rungs;
    }

    getTotalRungs(): number | undefined {
        return this.totalRungs;
    }

    getLegs(): Leg[] | undefined {
        return this.legs;
    }

    getTotalLegs(): number | undefined {
        return this.totalLegs;
    }

    getLegData(index: number): Leg | undefined {
        const legs = this.getLegs();

        return legs && legs[index] !== undefined ? legs[index] : undefined;
    }

    shouldShowRung(): boolean {
        return this.showRung;
    }

    shouldShowLegColor(): boolean {
        return this.showLegColor;
    }

    getStyle(leg: Leg): object {
        let styleObject: { [klass: string]: any } = {};

        if (this.shouldShowLegColor()) {
            styleObject.color = get(leg, "color");
        }

        return styleObject;
    }
}
