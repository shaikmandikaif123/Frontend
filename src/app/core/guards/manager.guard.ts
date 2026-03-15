import { Injectable } from '@angular/core';
import { Router, CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { LoggerService } from '../services/logger.service';

@Injectable({
  providedIn: 'root'
})
export class ManagerGuard implements CanActivate {
  constructor(
    private authService: AuthService,
    private router: Router,
    private logger: LoggerService
  ) {}

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    if (this.authService.isManager()) {
      this.logger.info(`Manager access granted to ${state.url}`);
      return true;
    }

    this.logger.warn(`Manager access denied to ${state.url} - Insufficient permissions`);
    this.router.navigate(['/dashboard']);
    return false;
  }
}
