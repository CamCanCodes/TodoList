import { Component, EventEmitter, Output, signal } from '@angular/core';
import { ModalWindow } from "../modal-window/modal-window";
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-info-window',
  imports: [ModalWindow],
  templateUrl: './info-window.html',
  styleUrl: './info-window.scss'
})
export class InfoWindow {
  @Output() closed = new EventEmitter<void>();
  headerText = signal('Welcome to the Todo List App!');
  text = signal('This Todo List app allows you to create and save todo lists with ease! Click on the add button to start adding!');

  closedHandler(){
    this.closed.emit();
  }
}
