import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent } from '@angular/common/http';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { LoggerService } from '../services/logger.service';

@Injectable()
export class LoggingInterceptor implements HttpInterceptor {
  constructor(private logger: LoggerService) {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const startTime = Date.now();
    this.logger.info(`HTTP ${req.method} ${req.url}`);

    return next.handle(req).pipe(
      tap({
        next: (event: HttpEvent<any>) => {
          if (event.type === 4) { // HttpResponse
            const duration = Date.now() - startTime;
            this.logger.info(`HTTP ${req.method} ${req.url} - ${event.status} (${duration}ms)`);
          }
        },
        error: (error: any) => {
          const duration = Date.now() - startTime;
          this.logger.error(`HTTP ${req.method} ${req.url} - Error (${duration}ms)`, error);
        }
      })
    );
  }
}
