import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewExpedientComponent } from './view-expedient.component';

describe('ViewExpedientComponent', () => {
  let component: ViewExpedientComponent;
  let fixture: ComponentFixture<ViewExpedientComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ViewExpedientComponent]
    });
    fixture = TestBed.createComponent(ViewExpedientComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
