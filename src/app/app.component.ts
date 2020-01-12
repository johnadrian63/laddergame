import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'laddergame';

  getData(): any[] {
    return [1, 2, 3, 4, 5, 6, 7, 8, 10, 11, 12, 13, 14, 15];
  }
}
