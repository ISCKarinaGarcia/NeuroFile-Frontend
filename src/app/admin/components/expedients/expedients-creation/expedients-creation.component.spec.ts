import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExpedientsCreationComponent } from './expedients-creation.component';

describe('ExpedientsCreationComponent', () => {
  let component: ExpedientsCreationComponent;
  let fixture: ComponentFixture<ExpedientsCreationComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ExpedientsCreationComponent]
    });
    fixture = TestBed.createComponent(ExpedientsCreationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
