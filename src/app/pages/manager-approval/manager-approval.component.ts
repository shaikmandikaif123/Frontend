import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LeaveService } from '../../core/services/leave.service';
import { Leave } from '../../core/models/leave.model';

@Component({
selector: 'app-manager-approval',
standalone: true,
imports: [CommonModule, FormsModule, DatePipe],
templateUrl: './manager-approval.component.html'
})
export class ManagerApprovalComponent implements OnInit {

pendingLeaves: Leave[] = [];
selectedLeave?: Leave;

rejectionReason = '';

loading = false;
error = '';

showRejectionForm = false;

currentUser: any;

constructor(private leaveService: LeaveService) {}

ngOnInit(): void {

const user = localStorage.getItem('currentUser');

if (user) {

  this.currentUser = JSON.parse(user);

  const managerId = Number(this.currentUser.id);

  this.loading = true;

  this.leaveService.getPendingLeaves(managerId).subscribe({

    next: (leaves: Leave[]) => {

      this.pendingLeaves = leaves;
      this.loading = false;

    },

    error: () => {

      this.error = "Failed to load leaves";
      this.loading = false;

    }

  });

}


}

selectLeave(leave: Leave) {

this.selectedLeave = leave;


}

approveLeave() {

if (!this.selectedLeave) return;

this.leaveService
  .approveLeave(Number(this.selectedLeave.leaveId))
  .subscribe(() => {

    this.selectedLeave = undefined;
    this.ngOnInit();

  });

}

rejectLeave() {
if (!this.selectedLeave) return;

this.leaveService
  .rejectLeave(Number(this.selectedLeave.leaveId))
  .subscribe(() => {

    this.selectedLeave = undefined;
    this.showRejectionForm = false;
    this.rejectionReason = '';

    this.ngOnInit();

  });

}

showRejectForm() {
this.showRejectionForm = true;

}

cancelAction() {
this.showRejectionForm = false;
this.rejectionReason = '';


}

}
