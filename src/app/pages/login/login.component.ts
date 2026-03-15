import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { LoggerService } from '../../core/services/logger.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
  standalone: true,

  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule   // ✅ ADD THIS
  ]

})
export class LoginComponent {

  loginForm: FormGroup;
  loading = false;
  error = '';

  returnUrl: string = '';
  userType: string = 'employee';

  constructor(
    private formBuilder: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute,
    private logger: LoggerService
  ) {

    this.loginForm = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });

    this.userType =
      this.route.snapshot.queryParams['userType'] || 'employee';

    this.returnUrl =
      this.route.snapshot.queryParams['returnUrl'] || '/dashboard';

  }

  get email() {
    return this.loginForm.get('email');
  }

  get password() {
    return this.loginForm.get('password');
  }

  onSubmit(): void {

    if (this.loginForm.invalid) {
      this.error = 'Please fill in all fields correctly';
      return;
    }

    this.loading = true;
    this.error = '';

    this.authService.login(this.loginForm.value).subscribe({

      next: (res) => {

        this.authService.saveAuthData(res);

        this.router.navigate(['/dashboard']);

      },

      error: (error) => {

        this.error = error.message || 'Login failed. Please try again.';
        this.loading = false;

        this.logger.error(`Login error: ${this.error}`);

      }

    });

  }

}