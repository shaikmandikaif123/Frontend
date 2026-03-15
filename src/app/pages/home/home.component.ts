import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
  standalone: true,
  imports: [CommonModule, RouterLink]
})
export class HomeComponent {
  constructor(private authService: AuthService, private router: Router) {}

  isAuthenticated(): boolean {
    return this.authService.isAuthenticated();
  }

  goToManagerLogin(): void {
    this.router.navigate(['/login'], { queryParams: { userType: 'manager' } });
  }

  goToEmployeeLogin(): void {
    this.router.navigate(['/login'], { queryParams: { userType: 'employee' } });
  }
}
