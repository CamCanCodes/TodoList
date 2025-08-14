import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TodoList } from './todo-list/todo-list';
import { TodoItemDto } from '../dto/TodoItemDto';
import { InfoWindow } from "./info-window/info-window";
import { ThemeService } from './theme.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, TodoList, InfoWindow],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  showInfo = signal(false);

  constructor(private themeService : ThemeService){
  }

  toggleDarkMode(){
    this.themeService.toggleTheme();
  }

  showInfoClickedHandler(){
    console.log('show!');
    this.showInfo.set(!this.showInfo());
  }
}
