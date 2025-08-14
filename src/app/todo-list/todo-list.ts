import { Component, ElementRef, input, signal, ViewChild, HostListener } from '@angular/core';
import { TodoDateHeader } from "../todo-date-header/todo-date-header";
import { TodoItemDto } from '../../dto/TodoItemDto';
import {MatDatepickerModule} from '@angular/material/datepicker';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatNativeDateModule } from '@angular/material/core';
import { DisplayMessage } from "../display-message/display-message";
import { MatTimepickerModule } from '@angular/material/timepicker';
import { TodoItem } from '../todo-item/todo-item';
import { ThemeService } from '../theme.service';

@Component({
  selector: 'app-todo-list',
  imports: [TodoDateHeader, DisplayMessage, MatNativeDateModule, MatDatepickerModule, MatTimepickerModule, MatFormFieldModule, MatInputModule, FormsModule],
  templateUrl: './todo-list.html',
  styleUrl: './todo-list.scss'
})
export class TodoList {
  // Items list
  groupedTodoItems = this.initializeGroupedList();
  // New items
  adding = false;
  newText = signal('New item...');
  newDate = signal(new Date(Date.now()));
  newTime = signal(new Date(Date.now()));
  // Utilities
  expandAllHeaders = false;
  // Message handling
  message = signal<string>('');
  messageError = signal<boolean>(false);

  addItem(text: string, date: Date) {
    console.log(text);
    if (text === ''){
      throw ('Text cannot be empty!');
    }
    const todoItem = new TodoItemDto(Date.now().toString(), text, date);
    const dateKey = this.getDateOnly(date);
    const grouped = { ...this.groupedTodoItems() };

    if (!grouped[dateKey]) {
      grouped[dateKey] = [];
    }
    grouped[dateKey].push(todoItem);

    this.groupedTodoItems.set(grouped);
  }

  addClicked(){
    if (this.adding)
    {
      try{
        const dateTime = new Date(this.newDate().setHours(
          this.newTime().getHours(),
          this.newTime().getMinutes(),
          this.newTime().getSeconds(),
          this.newTime().getMilliseconds()
        ));
        this.addItem(this.newText(), dateTime);
      }
      catch(err){
        this.showMessage('Text cannot be empty!', true);
        return;
      }
      this.showMessage('Item added!', false);
    }
    this.adding = !this.adding;
  }

  addCanceled(){
    this.adding = false;
  }

  itemDeletedHandler(dateKey : string, id : TodoItemDto){
    const grouped = { ...this.groupedTodoItems() };

    if (!grouped[dateKey]) {
      grouped[dateKey] = [];
    }
    grouped[dateKey] = grouped[dateKey].filter((item) => item.id != id.id);
    if (grouped[dateKey].length == 0){
      delete grouped[dateKey];
    }
    this.groupedTodoItems.set(grouped);
    this.showMessage('Item deleted: ' + id.name);
  }

  saveHandler(){
    this.saveToCookies();
    this.showMessage('Todo list saved.', false);
  }

  saveToCookies(){
    let todoList : TodoItemDto[] = [];
    const groupedList = this.groupedTodoItems();
    const todoKeys = Object.keys(groupedList);
    todoKeys.forEach((key) => {
      todoList = todoList.concat(groupedList[key]);
    })
    const json = JSON.stringify(todoList);
    document.cookie = `todoList=${encodeURIComponent(json)}; path=/; max-age=${60 * 60 * 24 * 30}`;
  }

  groupedTodoKeys(){
    return Object.keys(this.groupedTodoItems());
  }

  initializeGroupedList(){
    let _itemsList : TodoItemDto[] = [
      new TodoItemDto(Date.now().toString(), 'Do homework', new Date(2025, 0)),
      new TodoItemDto((Date.now() + 1).toString(),'Finish testing', new Date(2026, 0))
    ];
    const match = document.cookie.match(/(?:^|; )todoList=([^;]*)/);
    if (match){
      try{
        const todos : TodoItemDto[] = JSON.parse(decodeURIComponent(match[1]));
        // Convert date strings to Date objects
        todos.forEach(item => {
          if (typeof item.date === 'string') {
            item.date = new Date(item.date);
          }
        });
        _itemsList = todos;
      } catch (e) {
        this.showMessage(JSON.stringify(e), true);
      }
    }
    const groupedList = this.groupItemsByDate(_itemsList);
    return signal<{[date: string]: TodoItemDto[]}>(groupedList);
  }

  groupItemsByDate(itemsList : TodoItemDto[]): { [date: string]: TodoItemDto[] } {
    const grouped: { [date: string]: TodoItemDto[] } = {};
    itemsList.forEach(item => {
      // Format date as YYYY-MM-DD for grouping
      const dateKey = item.date instanceof Date
        ? this.getDateOnly(item.date)
        : new Date(item.date).toISOString().split('T')[0];
      if (!grouped[dateKey]) {
        grouped[dateKey] = [];
      }
      grouped[dateKey].push(item);
    });
    return grouped;
  }

  getDateOnly(date : Date){
    return date.toISOString().split('T')[0]
  }

  expandAllClicked() {
    this.expandAllHeaders = !this.expandAllHeaders;
  }

  completeAllClicked(){
    const grouped = { ...this.groupedTodoItems() };
    Object.keys(grouped).forEach(dateKey => {
      grouped[dateKey].forEach(item => {
        item.completed = true;
      });
    });
    this.groupedTodoItems.set(grouped);
  }

  incompleteAllClicked(){
    const grouped = { ...this.groupedTodoItems() };
    Object.keys(grouped).forEach(dateKey => {
      grouped[dateKey].forEach(item => {
        item.completed = false;
      });
    });
    this.groupedTodoItems.set(grouped);
  }

  showMessage(message : string, error : boolean = false){
    this.messageError.set(error);
    this.message.set(message);
  }

  @HostListener('window:keydown', ['$event'])
  handleKeyDown(event: KeyboardEvent) {
    if (event.ctrlKey ) {
      switch(event.key.toLowerCase()) {
        case 's':
          event.preventDefault();
          this.saveHandler();
          break;
        case 'a':
          event.preventDefault();
          this.addClicked();
      }
    }
  }
}
