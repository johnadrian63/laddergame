import { Component, ElementRef, ViewChild, Input } from "@angular/core";

@Component({
    selector: "app-loading",
    templateUrl: "./loading.component.html",
    styleUrls: [
        "./loading.component.scss"
    ]
})
export class LoadingComponent {
    static readonly LOADER_TYPE_OVERLAY = "overlay";
    static readonly LOADER_TYPE_SIMPLE = "simple";

    @Input() type: string = LoadingComponent.LOADER_TYPE_SIMPLE;
    @Input() size: string = "sm";
    @Input() text: string = "";

    constructor() {
    }

    isTypeOverlay(): boolean {
        return this.getType() == LoadingComponent.LOADER_TYPE_OVERLAY;
    }

    isTypeSimple(): boolean {
        return this.getType() == LoadingComponent.LOADER_TYPE_SIMPLE;
    }

    getType(): string {
        return this.type;
    }

    getText(): string {
        return this.text;
    }


    getSize(): string {
        return this.size;
    }

    getClassSize(): string {
        return `loader-${this.getSize()}`;
    }
}
