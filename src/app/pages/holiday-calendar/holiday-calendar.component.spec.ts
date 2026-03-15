import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HolidayCalendarComponent } from './holiday-calendar.component';
import { HolidayService } from '../../core/services/holiday.service';
import { LoggerService } from '../../core/services/logger.service';
import { of } from 'rxjs';

describe('HolidayCalendarComponent', () => {
  let component: HolidayCalendarComponent;
  let fixture: ComponentFixture<HolidayCalendarComponent>;

  beforeEach(async () => {
    const holidayServiceSpy = jasmine.createSpyObj('HolidayService', ['getHolidaysByMonth']);
    holidayServiceSpy.getHolidaysByMonth.and.returnValue(of([]));

    await TestBed.configureTestingModule({
      declarations: [ HolidayCalendarComponent ],
      providers: [
        { provide: HolidayService, useValue: holidayServiceSpy },
        LoggerService
      ]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(HolidayCalendarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
