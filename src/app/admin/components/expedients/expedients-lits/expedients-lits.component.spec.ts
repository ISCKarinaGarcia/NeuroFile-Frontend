import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExpedientsLitsComponent } from './expedients-lits.component';

describe('ExpedientsLitsComponent', () => {
  let component: ExpedientsLitsComponent;
  let fixture: ComponentFixture<ExpedientsLitsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ExpedientsLitsComponent]
    });
    fixture = TestBed.createComponent(ExpedientsLitsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
