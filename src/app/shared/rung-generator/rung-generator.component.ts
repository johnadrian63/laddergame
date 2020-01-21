import * as _ from "lodash";
import { Component } from "@angular/core";
import { rungGenerator } from "./rung-generator.service";
@Component({
  selector: "app-rung-generator",
  templateUrl: "./rung-generator.component.html",
  styleUrls: [
    "./rung-generator.component.scss"
  ]
})
export class RungGeneratorComponent {
  private rungs: number[];
  constructor() {
    this.rungs = rungGenerator([0, 0, 0, 0, 0, 0]);
  }

  getColumns(): any[] {
    return rungGenerator([0, 0, 0, 0, 0, 0]);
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
      },
      {
        id: 4,
      },
      {
        id: 4,
      },
      {
        id: 4,
      },
      {
        id: 4,
      },
      {
        id: 4,
      },
      {
        id: 4,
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


