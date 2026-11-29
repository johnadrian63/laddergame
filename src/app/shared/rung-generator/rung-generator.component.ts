import { has, size, get, isUndefined } from "lodash-es";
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
import { RungCell, RungContainer, MODE_ON } from "./rung-util";
import { Leg } from "./rung-util";
import { RungGeneratorService } from "./rung-generator.service";
import { RungState } from "./rung-state";
import { interval, of } from "rxjs";
import { takeUntil } from "rxjs/operators";
import { SubscriptionAbstract } from "../../core/subscription-abstract";
@Component({
    selector: "app-rung-generator",
    templateUrl: "./rung-generator.component.html",
    styleUrls: ["./rung-generator.component.scss"],
})
export class RungGeneratorComponent
    extends SubscriptionAbstract
    implements OnInit, OnChanges, OnDestroy
{
    @Input() legs: Leg[] = [];
    @Input() rungs: RungContainer[];
    @Input() showRung: boolean = true;
    @Input() showLegColor: boolean = true;
    @Output() onCompleted: EventEmitter<undefined> =
        new EventEmitter<undefined>();
    private totalLegs: number;
    private totalRungs: number;
    private currentList: RungContainer[];
    private rungState: RungState;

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
            // console.log("REGENARTE", changes.rungs.currentValue);
            this.initialize();
        }
    }

    ngOnDestroy() {
        this.destroySubscriptions();
        // this.destroyTimer();
    }

    private destroyTimer(): void {
        if (!this.rungState) {
            return;
        }
        this.rungState.destroy();
    }

    private initialize(): void {
        this.totalLegs = size(this.getLegs());
        this.totalRungs = size(this.getTotalRungs());
        // console.log("BUILD RUNG CONTAINERS: ", this.getRungs());

        // const s1 = new RungState(this.rungs);
        // s1.setColor("#ce26b4");
        // s1.go(0);

        // console.log("this.hasRungs()", this.rungs);
        // console.log("this.hasRungs()", this.hasRungs());
        // if (this.hasRungs()) {
        //     return;
        // }

        // const TOTAL_ROWS = 20;
        // this.rungGeneratorService.generateRungs(this.getTotalLegs(), TOTAL_ROWS)
        //     .subscribe((currentList: RungContainer[]) => {
        //         this.rungs = currentList;
        //         console.log("currentList", this.currentList);
        //         const s1 = new RungState(this.currentList);
        //         const s2 = new RungState(this.currentList);
        //         const s3 = new RungState(this.currentList);
        //         const s4 = new RungState(this.currentList);
        //         const s5 = new RungState(this.currentList);
        //         const s6 = new RungState(this.currentList);
        //         const s7 = new RungState(this.currentList);
        //         const s8 = new RungState(this.currentList);
        //         const s9 = new RungState(this.currentList);
        //         const s10 = new RungState(this.currentList);

        //         // s1.setColor("#1444cc");
        //         // s1.go(0);

        //         // s2.setColor("#2ce40d");
        //         // s2.go(1);

        //         // s3.setColor("#f70825");
        //         // s3.go(3);

        //         // s4.setColor("#e2d878");
        //         // s4.go(4);

        //         // s5.setColor("#ce26b4");
        //         // s5.go(8);

        //         // s6.setColor("#fb0beb");
        //         // s6.go(10);

        //         // s7.setColor("#fffe15");
        //         // s7.go(12);

        //         // s8.setColor("#fed8ff");
        //         // s8.go(13);

        //         // s9.setColor("#d8ffd8");
        //         // s9.go(6);

        //         // s10.setColor("#0d33bc");
        //         // s10.go(7);
        // });
    }

    private onPlay(): void {
        this.start(0);
    }

    private start(counter: number): void {
        if (counter >= this.getTotalLegs()) {
            console.log("ASDASD", this.getLegs());
            this.onCompleted.emit(undefined);
            return;
        }
        this.rungState = new RungState(this.getRungs());
        const legs = this.getLegs();
        if (!legs[counter]?.color) {
            legs[counter].color = this.getRandomColor();
        }
        this.rungState.setColor(legs[counter]?.color);
        this.rungState.go(counter);
        this.rungState.onComplete(() => {
            this.legs[counter].finalBet =
                this.legs[this.rungState.getCurrentColumnIndex()]?.bet;
            this.legs[counter].finalIdeogramId =
                this.legs[this.rungState.getCurrentColumnIndex()]?.ideogramId;
            this.start(counter + 1);
        });
    }

    private getRandomColor(): string {
        const MIN_COLOR_LENGTH = 5;
        // const color = Math.floor(Math.random() * 16777215).toString(16);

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
        return !isUndefined(legs[index]) ? legs[index] : undefined;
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
