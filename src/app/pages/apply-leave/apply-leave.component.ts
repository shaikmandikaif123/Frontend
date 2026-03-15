import { Component, OnInit } from '@angular/core'
import { CommonModule } from '@angular/common'
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms'
import { Router } from '@angular/router'
import { AuthService } from '../../core/services/auth.service'
import { LeaveService } from '../../core/services/leave.service'
import { HolidayService } from '../../core/services/holiday.service'
import { LoggerService } from '../../core/services/logger.service'

@Component({
  selector: 'app-apply-leave',
  templateUrl: './apply-leave.component.html',
  styleUrls: ['./apply-leave.component.css'],
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule]
})
export class ApplyLeaveComponent implements OnInit {

  leaveForm: FormGroup
  loading = false
  error = ''
  success = ''

  constructor(
    private formBuilder: FormBuilder,
    private leaveService: LeaveService,
    private authService: AuthService,
    private holidayService: HolidayService,
    private router: Router,
    private logger: LoggerService
  ) {

    const today = new Date().toISOString().split('T')[0]

    this.leaveForm = this.formBuilder.group({
      startDate: [today, Validators.required],
      endDate: [today, Validators.required],
      reason: ['', [Validators.required, Validators.minLength(10)]]
    })

  }

  ngOnInit(): void {

    this.logger.info('Apply Leave component initialized')

    this.holidayService.loadHolidays().subscribe({
      next: (holidays) => {
        this.holidayService.setHolidays(holidays)
      },
      error: () => {
        this.logger.warn("Failed to load holidays")
      }
    })

  }

  get startDate() {
    return this.leaveForm.get('startDate')
  }

  get endDate() {
    return this.leaveForm.get('endDate')
  }

  get reason() {
    return this.leaveForm.get('reason')
  }

  calculateWorkingDays(): number {

    const start = new Date(this.startDate?.value)
    const end = new Date(this.endDate?.value)

    let count = 0

    while (start <= end) {

      if (!this.holidayService.isWeekend(start) &&
          !this.holidayService.isHoliday(start)) {
        count++
      }

      start.setDate(start.getDate() + 1)
    }

    return count
  }

  onSubmit(): void {

    if (this.leaveForm.invalid) {
      this.error = 'Please fill all fields correctly'
      return
    }

    const currentUser = this.authService.getCurrentUser()

    if (!currentUser) {
      this.error = 'User not authenticated'
      return
    }

    const request = {
      employeeId: Number(currentUser.id),
      startDate: this.leaveForm.value.startDate,
      endDate: this.leaveForm.value.endDate,
      reason: this.leaveForm.value.reason
    }

    this.loading = true

    this.leaveService.applyLeave(request).subscribe({

      next: () => {
        this.success = "Leave applied successfully"
        this.loading = false
        this.router.navigate(['/dashboard'])
      },

      error: () => {
        this.error = "Failed to apply leave"
        this.loading = false
      }

    })

  }

  goBack(): void {
    this.router.navigate(['/dashboard'])
  }

}