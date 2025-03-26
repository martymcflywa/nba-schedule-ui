import { TestBed } from '@angular/core/testing';

import { ScheduleBuilderService } from './schedule-builder.service';

describe('ScheduleBuilderService', () => {
  let service: ScheduleBuilderService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ScheduleBuilderService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
