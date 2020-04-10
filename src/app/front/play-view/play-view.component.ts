import { Component, ElementRef, ViewChild } from "@angular/core";
import { ContentRungModelService } from "../../model/content/content-rung-model.service.ts";
@Component({
  selector: "app-play-view",
  templateUrl: "./play-view.component.html",
  styleUrls: [
    "./play-view.component.scss"
  ]
})
export class PlayViewComponent {
    constructor(private contentRungModelService: ContentRungModelService) {
        this.contentRungModelService
          .get(15)
          .subscribe(); 
    }
}
