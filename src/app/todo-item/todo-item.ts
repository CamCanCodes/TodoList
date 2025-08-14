import { Component, input, ViewChild, ElementRef } from '@angular/core';
import { TodoItemDto } from '../../dto/TodoItemDto';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-todo-item',
  imports: [FormsModule],
  templateUrl: './todo-item.html',
  styleUrl: './todo-item.scss'
})
export class TodoItem {
  todoItem = input.required<TodoItemDto>();
  itemDeleted = input.required<(id: TodoItemDto) => void>();
  isActive = false;
  isEditing = false;

  @ViewChild('editInput') editInput!: ElementRef<HTMLInputElement>;

  deleteClicked(){
    this.itemDeleted()(this.todoItem());
  }

  editClicked(){
    this.isEditing = !this.isEditing;
  }

  editOptionKeyDownHandler(event: KeyboardEvent){
    if (event.key === 'Enter') {
      this.editClicked();
    }
  }

  toggleCompleted() {
    const item = this.todoItem();
    item.completed = !item.completed;
  }

  ngAfterViewChecked() {
    if (this.isEditing && this.editInput) {
      this.editInput.nativeElement.focus();
    }
  }
}
