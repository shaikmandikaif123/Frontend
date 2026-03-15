import { Injectable } from '@angular/core'
import { HttpClient } from '@angular/common/http'
import { Observable, BehaviorSubject } from 'rxjs'
import { environment } from '../../../environments/environment'
import { AuthResponse } from '../models/auth-response.model'
import { User } from '../models/user.model'

@Injectable({
providedIn: 'root'
})
export class AuthService {

private apiUrl = environment.apiUrl

private currentUserSubject = new BehaviorSubject<User | null>(this.getCurrentUser())

currentUser$ = this.currentUserSubject.asObservable()

constructor(private http: HttpClient) {}

signup(data:any): Observable<AuthResponse> {


return this.http.post<AuthResponse>(
  `${this.apiUrl}/auth/signup`,
  data
)


}

login(data:any): Observable<AuthResponse> {


return this.http.post<AuthResponse>(
  `${this.apiUrl}/auth/login`,
  data
)


}

saveAuthData(response: AuthResponse): void {


localStorage.setItem("authToken", response.token)

localStorage.setItem("currentUser", JSON.stringify(response.user))

this.currentUserSubject.next(response.user)


}

getCurrentUser(): User | null {


const user = localStorage.getItem("currentUser")

if (!user) return null

return JSON.parse(user)


}

getToken(): string | null {


return localStorage.getItem("authToken")


}

isAuthenticated(): boolean {


return !!this.getToken()


}

isManager(): boolean {


const user = this.getCurrentUser()

if (!user) return false

return user.role === "MANAGER"


}

isEmployee(): boolean {


const user = this.getCurrentUser()

if (!user) return false

return user.role === "EMPLOYEE"


}

logout(): void {


localStorage.removeItem("authToken")

localStorage.removeItem("currentUser")

this.currentUserSubject.next(null)


}

}
