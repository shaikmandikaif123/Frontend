import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ManagerApprovalComponent } from './manager-approval.component';
import { LeaveService } from '../../core/services/leave.service';
import { AuthService } from '../../core/services/auth.service';
import { LoggerService } from '../../core/services/logger.service';
import { FormsModule } from '@angular/forms';

describe('ManagerApprovalComponent', () => {
  let component: ManagerApprovalComponent;
  let fixture: ComponentFixture<ManagerApprovalComponent>;

  beforeEach(async () => {
    const leaveServiceSpy = jasmine.createSpyObj('LeaveService', ['getPendingLeaves', 'approveLeave', 'rejectLeave']);
    const authServiceSpy = jasmine.createSpyObj('AuthService', ['isManager']);

    await TestBed.configureTestingModule({
      declarations: [ ManagerApprovalComponent ],
      imports: [ FormsModule ],
      providers: [
        { provide: LeaveService, useValue: leaveServiceSpy },
        { provide: AuthService, useValue: authServiceSpy },
        LoggerService
      ]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ManagerApprovalComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
