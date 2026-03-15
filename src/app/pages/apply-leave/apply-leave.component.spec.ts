import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ApplyLeaveComponent } from './apply-leave.component';
import { AuthService } from '../../core/services/auth.service';
import { LeaveService } from '../../core/services/leave.service';
import { HolidayService } from '../../core/services/holiday.service';
import { LoggerService } from '../../core/services/logger.service';
import { RouterTestingModule } from '@angular/router/testing';
import { ReactiveFormsModule } from '@angular/forms';

describe('ApplyLeaveComponent', () => {
  let component: ApplyLeaveComponent;
  let fixture: ComponentFixture<ApplyLeaveComponent>;

  beforeEach(async () => {
    const authServiceSpy = jasmine.createSpyObj('AuthService', ['getCurrentUser']);
    const leaveServiceSpy = jasmine.createSpyObj('LeaveService', ['applyLeave']);
    const holidayServiceSpy = jasmine.createSpyObj('HolidayService', ['isWeekend', 'isHoliday']);

    await TestBed.configureTestingModule({
      declarations: [ ApplyLeaveComponent ],
      imports: [ RouterTestingModule, ReactiveFormsModule ],
      providers: [
        { provide: AuthService, useValue: authServiceSpy },
        { provide: LeaveService, useValue: leaveServiceSpy },
        { provide: HolidayService, useValue: holidayServiceSpy },
        LoggerService
      ]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ApplyLeaveComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
