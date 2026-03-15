import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LeaveService } from '../../core/services/leave.service';
import { LeaveBalance } from '../../core/models/leave.model';

@Component({
selector: 'app-leave-balance',
standalone: true,
imports: [CommonModule],
templateUrl: './leave-balance.component.html'
})
export class LeaveBalanceComponent implements OnInit {

leaveBalance!: LeaveBalance;

loading = false;
error = '';

constructor(private leaveService: LeaveService) {}

ngOnInit(): void {

const user = localStorage.getItem('currentUser');

if (!user) return;

const currentUser = JSON.parse(user);

const employeeId = Number(currentUser.id);

this.loading = true;

this.leaveService.getLeaveBalance(employeeId).subscribe({

  next: (data) => {

    this.leaveBalance = data;
    this.loading = false;

  },

  error: () => {

    this.error = "Failed to load leave balance";
    this.loading = false;

  }

});

}

}