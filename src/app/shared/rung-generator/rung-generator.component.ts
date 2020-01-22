import * as _ from "lodash";
import { Component } from "@angular/core";
import { generateEmptyRungs, rungGenerator } from "./rung-generator.service";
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
    const list = generateEmptyRungs(10);
    const THRESHOLD = 2;

    if (list.length > THRESHOLD) {
      //customIndex = _.random(1, 2);
    }
    return rungGenerator(list);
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


