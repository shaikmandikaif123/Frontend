import { Injectable } from '@angular/core'
import { HttpClient } from '@angular/common/http'
import { Observable } from 'rxjs'
import { environment } from '../../../environments/environment'
import { Leave } from '../models/leave.model'

@Injectable({
providedIn: 'root'
})
export class ManagerService {

private apiUrl = environment.apiUrl

constructor(private http: HttpClient) {}

getPendingLeaves(managerId:number): Observable<Leave[]> {

return this.http.get<Leave[]>(
  `${this.apiUrl}/managers/${managerId}/pending-leaves`
)


}

approveLeave(leaveId:number): Observable<any> {

return this.http.put(
  `${this.apiUrl}/managers/approve/${leaveId}`,
  {}
)


}

rejectLeave(leaveId:number): Observable<any> {

return this.http.put(
  `${this.apiUrl}/managers/reject/${leaveId}`,
  {}
)


}

}
