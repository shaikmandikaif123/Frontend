import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { Leave, LeaveBalance, LeaveRequest } from '../models/leave.model';

@Injectable({
providedIn: 'root'
})
export class LeaveService {

private apiUrl = environment.apiUrl;

constructor(private http: HttpClient) {}

 applyLeave(data: LeaveRequest): Observable<Leave> {
    return this.http.post<Leave>(
      `${this.apiUrl}/leaves/apply`,
      data
    )
  }

getEmployeeLeaves(employeeId: number): Observable<Leave[]> {

return this.http.get<Leave[]>(
  `${this.apiUrl}/leaves/employee/${employeeId}`
);

}

cancelLeave(leaveId: number) {

return this.http.put(
  `${this.apiUrl}/leaves/cancel/${leaveId}`,
  {}
);

}

getPendingLeaves(managerId: number): Observable<Leave[]> {

return this.http.get<Leave[]>(
  `${this.apiUrl}/managers/${managerId}/pending-leaves`
);


}

approveLeave(leaveId: number) {

return this.http.put(
  `${this.apiUrl}/managers/approve/${leaveId}`,
  {}
);


}

rejectLeave(leaveId: number) {

return this.http.put(
  `${this.apiUrl}/managers/reject/${leaveId}`,
  {}
);
}

getLeaveBalance(employeeId: number): Observable<LeaveBalance> {

  return this.http.get<LeaveBalance>(
    `${this.apiUrl}/leaves/balance/${employeeId}`
  );

}

}
