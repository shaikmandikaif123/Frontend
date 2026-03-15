// import { Component, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { HolidayService } from '../../core/services/holiday.service';
// import { Holiday } from '../../core/models/holiday.model';
// import { LoggerService } from '../../core/services/logger.service';

// @Component({
//   selector: 'app-holiday-calendar',
//   templateUrl: './holiday-calendar.component.html',
//   styleUrls: ['./holiday-calendar.component.css'],
//   standalone: true,
//   imports: [CommonModule]
// })
// export class HolidayCalendarComponent implements OnInit {
//   holidays: Holiday[] = [];
//   loading = true;
//   error = '';
//   currentMonth = new Date();
//   selectedMonth = new Date();
//   monthDays: (number | null)[] = [];

//   constructor(
//     private holidayService: HolidayService,
//     private logger: LoggerService
//   ) {}

//   ngOnInit(): void {
//     this.loadHolidaysForMonth();
//   }

//   loadHolidaysForMonth(): void {
//     const year = this.selectedMonth.getFullYear();
//     const month = this.selectedMonth.getMonth() + 1;

//     this.logger.info(`Loading holidays for ${month}/${year}`);
//     this.holidayService.getHolidaysByMonth(month, year).subscribe({
//       next: (holidays) => {
//         this.holidays = holidays;
//         this.generateCalendar();
//         this.loading = false;
//       },
//       error: (error) => {
//         this.error = 'Failed to load holidays';
//         this.loading = false;
//         this.logger.error(this.error);
//       }
//     });
//   }

//   generateCalendar(): void {
//     const year = this.selectedMonth.getFullYear();
//     const month = this.selectedMonth.getMonth();

//     const firstDay = new Date(year, month, 1);
//     const lastDay = new Date(year, month + 1, 0);
//     const prevLastDay = new Date(year, month, 0).getDate();

//     const firstDayOfWeek = firstDay.getDay();
//     const daysInMonth = lastDay.getDate();

//     this.monthDays = [];

//     // Previous month days
//     for (let i = firstDayOfWeek - 1; i >= 0; i--) {
//       this.monthDays.push(null);
//     }

//     // Current month days
//     for (let i = 1; i <= daysInMonth; i++) {
//       this.monthDays.push(i);
//     }

//     // Next month days
//     const remainingDays = 42 - this.monthDays.length;
//     for (let i = 1; i <= remainingDays; i++) {
//       this.monthDays.push(null);
//     }
//   }

//   previousMonth(): void {
//     this.selectedMonth = new Date(
//       this.selectedMonth.getFullYear(),
//       this.selectedMonth.getMonth() - 1
//     );
//     this.loadHolidaysForMonth();
//   }

//   nextMonth(): void {
//     this.selectedMonth = new Date(
//       this.selectedMonth.getFullYear(),
//       this.selectedMonth.getMonth() + 1
//     );
//     this.loadHolidaysForMonth();
//   }

//   getMonthYear(): string {
//     return this.selectedMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
//   }

//   isToday(day: number | null): boolean {
//     if (!day) return false;
//     const today = new Date();
//     return (
//       day === today.getDate() &&
//       this.selectedMonth.getMonth() === today.getMonth() &&
//       this.selectedMonth.getFullYear() === today.getFullYear()
//     );
//   }

//   isHoliday(day: number | null): Holiday | undefined {
//     if (!day) return undefined;
//     const date = new Date(this.selectedMonth.getFullYear(), this.selectedMonth.getMonth(), day);
//     return this.holidays.find(h => {
//       const hDate = new Date(h.date);
//       return hDate.getDate() === day &&
//         hDate.getMonth() === date.getMonth() &&
//         hDate.getFullYear() === date.getFullYear();
//     });
//   }

//   isWeekend(day: number | null): boolean {
//     if (!day) return false;
//     const date = new Date(this.selectedMonth.getFullYear(), this.selectedMonth.getMonth(), day);
//     const dayOfWeek = date.getDay();
//     return dayOfWeek === 0 || dayOfWeek === 6;
//   }

//   getDayName(index: number): string {
//     const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
//     return days[index];
//   }
// }
