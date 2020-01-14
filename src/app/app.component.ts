import * as _ from "lodash";
import { Component, ElementRef, ViewChild } from "@angular/core";
import { NgbModal, ModalDismissReasons } from "@ng-bootstrap/ng-bootstrap";
import { Player } from "../types/player";

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  @ViewChild("setupModal", {static: false}) setupModal: ElementRef;
  private playerList: Player[] = [];
  name: string;
  rungColor: string;
  private id: number = 0;
  constructor(public modalService: NgbModal) {
  }

  open(): void {
    this.modalService.open(this.setupModal);
  }

  addPlayer(): void {
    this.playerList.push({
      id: this.id++,
      name: this.name,
      rungColor: this.rungColor
    });

    this.name = "";
    this.rungColor = "";
  }

  removePlayer(player: Player): void {
    this.playerList = _.remove(this.getPlayerList(), currentPlayer => {
      return player.id === currentPlayer.id;
    });
    this.id -= 1;
  }

  getPlayerList(): Player[] {
    return this.playerList;
  }

  getPlayerJson(): string {
    return JSON.stringify(this.getPlayerList());
  }

  getData(): any[] {
    return [1, 2, 3, 4, 5, 6, 7, 8, 10, 11, 12, 13, 14, 15];
  }
}
