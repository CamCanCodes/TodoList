export class TodoItemDto {
  constructor(
    public id: string,
    public name: string,
    public date: Date,
    public completed: boolean = false // Add this property
  ) {}
}