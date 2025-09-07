import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExpedientsDetailComponent } from './expedients-detail.component';

describe('ExpedientsDetailComponent', () => {
  let component: ExpedientsDetailComponent;
  let fixture: ComponentFixture<ExpedientsDetailComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ExpedientsDetailComponent]
    });
    fixture = TestBed.createComponent(ExpedientsDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
