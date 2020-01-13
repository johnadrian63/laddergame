import { Component, ElementRef, ViewChild } from '@angular/core';
import { NgbModal, ModalDismissReasons } from '@ng-bootstrap/ng-bootstrap';
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  @ViewChild("setupModal", {static: false}) setupModal: ElementRef;
  constructor(public modalService: NgbModal) {
  }

  open(): void {
    this.modalService.open(this.setupModal);
  }

  getData(): any[] {
    return [1, 2, 3, 4, 5, 6, 7, 8, 10, 11, 12, 13, 14, 15];
  }
}
