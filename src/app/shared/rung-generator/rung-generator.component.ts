import * as _ from "lodash";
import { Component, Input } from "@angular/core";
import { generateEmptyRungs, getTotalAllowableRandomNumbers, rungGenerator } from "./rung-generator.service";
import { Player } from "../../model/types/player";
@Component({
  selector: "app-rung-generator",
  templateUrl: "./rung-generator.component.html",
  styleUrls: [
    "./rung-generator.component.scss"
  ]
})
export class RungGeneratorComponent {
  @Input() players: Player[] = [];
  constructor() {

    let b = 10;

    console.log(getTotalAllowableRandomNumbers(b));




/*
    for (let i = 0; i < 4; i++) {
      let d = rungGenerator(generateEmptyRungs(5), 2);
    }
*/
  }

  getList(): any[] {
    return _.range(0, 10);
  }

}


