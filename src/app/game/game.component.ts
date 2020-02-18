import { Component, ElementRef, ViewChild } from "@angular/core";

@Component({
  selector: "app-game",
  templateUrl: "./game.component.html",
  styleUrls: [
    "./game.component.scss"
  ]
})
export class GameComponent {

  constructor() {
  }

  getColumns(): any[] {
    return [
      {
        id: 1,
      },
      {
        id: 2,
      },
      {
        id: 3,
      }
    ];
  }

  getRows(): any[] {
    return [
      {
        id: 1,
      },
      {
        id: 2,
      },
      {
        id: 3,
      },
      {
        id: 4,
      }
    ];
  }

  trackBy(index): number {
    return index;
  }
}


