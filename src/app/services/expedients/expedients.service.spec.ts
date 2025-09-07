import { TestBed } from '@angular/core/testing';

import { ExpedientsService } from './expedients.service';

describe('ExpedientsService', () => {
  let service: ExpedientsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ExpedientsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
