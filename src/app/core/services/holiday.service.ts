import { Injectable } from '@angular/core'
import { HttpClient } from '@angular/common/http'
import { environment } from '../../../environments/environment'
import { Observable } from 'rxjs'
import { Holiday } from '../models/holiday.model'

@Injectable({
providedIn: 'root'
})
export class HolidayService {

private apiUrl = environment.apiUrl

private holidays: Holiday[] = []

constructor(private http: HttpClient) {}

loadHolidays(): Observable<Holiday[]> {


return this.http.get<Holiday[]>(`${this.apiUrl}/holidays`)


}

setHolidays(data: Holiday[]) {


this.holidays = data


}

isWeekend(date: Date): boolean {


const day = date.getDay()

return day === 0 || day === 6


}

isHoliday(date: Date): boolean {


const formatted = date.toISOString().split('T')[0]

return this.holidays.some(
  h => h.holidayDate === formatted
)


}

}
