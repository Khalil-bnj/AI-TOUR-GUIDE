import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { AuthStateService } from '../services/auth-state.service';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  const authState = inject(AuthStateService);

  return next(req).pipe(
    catchError((err: HttpErrorResponse) => {
      switch (err.status) {
        case 401:
          authState.clearSession();
          router.navigate(['/auth/login']);
          break;
        case 403:
          router.navigate(['/auth/login']);
          break;
        case 500:
        case 502:
        case 503:
          console.error('[HTTP] Server error:', err.message);
          break;
        default:
          console.error('[HTTP] Error:', err.status, err.message);
      }
      return throwError(() => err);
    })
  );
};
