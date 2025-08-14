import { Component, input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-modal-window',
  templateUrl: './modal-window.html',
  styleUrl: './modal-window.scss'
})
export class ModalWindow {
  headerText = input<string>('Information');
  text = input<string>('This is a modal window!');
  @Output() closed = new EventEmitter<void>();

  closeClicked() {
    this.closed.emit();
  }
}
