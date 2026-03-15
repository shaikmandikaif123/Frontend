import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LeaveBalanceComponent } from './leave-balance.component';
import { AuthService } from '../../core/services/auth.service';
import { LeaveService } from '../../core/services/leave.service';
import { LoggerService } from '../../core/services/logger.service';
import { RouterTestingModule } from '@angular/router/testing';

describe('LeaveBalanceComponent', () => {
  let component: LeaveBalanceComponent;
  let fixture: ComponentFixture<LeaveBalanceComponent>;

  beforeEach(async () => {
    const authServiceSpy = jasmine.createSpyObj('AuthService', ['getCurrentUser']);
    const leaveServiceSpy = jasmine.createSpyObj('LeaveService', ['getLeaveBalance']);

    await TestBed.configureTestingModule({
      declarations: [ LeaveBalanceComponent ],
      imports: [ RouterTestingModule ],
      providers: [
        { provide: AuthService, useValue: authServiceSpy },
        { provide: LeaveService, useValue: leaveServiceSpy },
        LoggerService
      ]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LeaveBalanceComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
