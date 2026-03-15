import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { AuthService } from '../services/auth.service';
import { LoggerService } from '../services/logger.service';
import { Router } from '@angular/router';

@Injectable()
export class ErrorInterceptor implements HttpInterceptor {
  constructor(
    private authService: AuthService,
    private logger: LoggerService,
    private router: Router
  ) {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    return next.handle(req).pipe(
      catchError((error: HttpErrorResponse) => {
        let errorMessage: string;

        if (error.error instanceof ErrorEvent) {
          errorMessage = `Error: ${error.error.message}`;
        } else {
          errorMessage = `Error Code: ${error.status}\nMessage: ${error.message}`;
        }

        this.logger.error(errorMessage);

        // Handle specific error codes
        switch (error.status) {
          case 401:
            // Unauthorized - token expired or invalid
            this.logger.warn('Token expired or invalid - Logging out');
            this.authService.logout();
            this.router.navigate(['/login']);
            break;
          case 403:
            // Forbidden
            this.logger.warn('Access forbidden');
            this.router.navigate(['/dashboard']);
            break;
          case 404:
            this.logger.error('Resource not found');
            break;
          case 500:
            this.logger.error('Server error');
            break;
        }

        return throwError(() => new Error(this.getErrorMessage(error)));
      })
    );
  }

  private getErrorMessage(error: HttpErrorResponse): string {
    if (error.error?.message) {
      return error.error.message;
    }
    return error.message || 'An error occurred';
  }
}
