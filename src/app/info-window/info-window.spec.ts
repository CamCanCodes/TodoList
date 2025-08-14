import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InfoWindow } from './info-window';

describe('InfoWindow', () => {
  let component: InfoWindow;
  let fixture: ComponentFixture<InfoWindow>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InfoWindow]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InfoWindow);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
