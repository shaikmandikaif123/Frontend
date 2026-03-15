export interface Leave {
  leaveId: number
  employeeName: string
  startDate: string
  endDate: string
  leaveDays: number
  status: string
}

export interface LeaveRequest {
  employeeId: number
  startDate: string
  endDate: string
  reason: string
}


export interface LeaveApprovalRequest {
  leaveId: string;
  status: LeaveStatus;
  rejectionReason?: string;
}

export interface LeaveBalance {
  annualLeaves: number
  usedLeaves: number
  remainingLeaves: number
}

export enum LeaveStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
  CANCELLED = 'CANCELLED'
}
