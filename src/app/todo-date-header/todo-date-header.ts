import { Component, input, signal, effect } from '@angular/core';
import { TodoItemDto } from '../../dto/TodoItemDto';
import { TodoItem } from "../todo-item/todo-item";

@Component({
  selector: 'app-todo-date-header',
  imports: [TodoItem],
  templateUrl: './todo-date-header.html',
  styleUrl: './todo-date-header.scss'
})
export class TodoDateHeader {
  todoDate = input.required<string>();
  todoItems = input.required<TodoItemDto[]>();
  todoItemDeleted = input.required<(dateKey : string, id : TodoItemDto) => void>();
  expandAll = input<boolean>(false);
  isExpanded = false;

  constructor() {
    effect(() => {
      if (this.expandAll()) {
        this.isExpanded = true;
      } else {
        this.isExpanded = false;
      }
    });
  }

  expanded(){
    this.isExpanded = !this.isExpanded;
  }

  itemDeletedHandler(deletedItem: TodoItemDto) {
    console.log(this);
    const callback = this.todoItemDeleted();
    if (callback){
      callback(this.todoDate(), deletedItem);
    }
  }

  sortedTodoItems(){
    return this.todoItems().sort((a, b) => a.date.getTime() - b.date.getTime());
  }
}
