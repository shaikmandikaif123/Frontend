import { Component, OnInit } from '@angular/core'
import { CommonModule, DatePipe, NgClass } from '@angular/common'
import { LeaveService } from '../../core/services/leave.service'
import { AuthService } from '../../core/services/auth.service'
import { Leave } from '../../core/models/leave.model'
import { ManagerService } from '../../core/services/manager.service'

@Component({
selector: 'app-dashboard',
standalone: true,
imports: [CommonModule, DatePipe, NgClass],
templateUrl: './dashboard.component.html'
})
export class DashboardComponent implements OnInit {

leaves: Leave[] = []

loading = false
error = ''

currentUser: any

constructor(
  private leaveService: LeaveService,
  private authService: AuthService,
  private managerService: ManagerService
) {}

ngOnInit() {

  const user = this.authService.getCurrentUser()

  if (!user) return

  this.currentUser = user
  this.loading = true

  if (user.role === 'EMPLOYEE') {

    this.leaveService
      .getEmployeeLeaves(user.id)
      .subscribe({
        next: (leaves) => {
          this.leaves = leaves
          this.loading = false
        },
        error: () => {
          this.error = "Failed to load leaves"
          this.loading = false
        }
      })

  }

  if (user.role === 'MANAGER') {

    this.managerService
      .getPendingLeaves(user.id)
      .subscribe({
        next: (leaves) => {
          this.leaves = leaves
          this.loading = false
        },
        error: () => {
          this.error = "Failed to load team leaves"
          this.loading = false
        }
      })

  }

}

getPendingCount(): number {
return this.leaves.filter(l => l.status === 'PENDING').length
}

getApprovedCount(): number {
return this.leaves.filter(l => l.status === 'APPROVED').length
}

getRejectedCount(): number {
return this.leaves.filter(l => l.status === 'REJECTED').length
}

}