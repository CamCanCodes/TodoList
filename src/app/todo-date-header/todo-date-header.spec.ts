import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TodoDateHeader } from './todo-date-header';

describe('TodoDateHeader', () => {
  let component: TodoDateHeader;
  let fixture: ComponentFixture<TodoDateHeader>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TodoDateHeader]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TodoDateHeader);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
