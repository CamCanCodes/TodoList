import { Component, input } from '@angular/core';

@Component({
  selector: 'app-display-message',
  templateUrl: './display-message.html',
  styleUrl: './display-message.scss'
})
export class DisplayMessage {
  message = input<string>('');
  isError = input<boolean>(false);

  shown = false;
  ngOnChanges() {
    if (this.message() !== '') {
      this.shown = true;
      setTimeout(() => {this.shown = false;}, 5000);
    }
  }
}
