import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { AuthResponse, LoginPayload, RegisterPayload } from '../core/models/user.models';
import { AuthStateService } from '../core/services/auth-state.service';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http      = inject(HttpClient);
  private readonly authState = inject(AuthStateService);

  login(payload: LoginPayload): Observable<AuthResponse> {
    return this.http.post<AuthResponse>('/api/auth/local', payload).pipe(
      tap(res => this.authState.setSession(res.jwt, res.user))
    );
  }

  register(payload: RegisterPayload): Observable<AuthResponse> {
    return this.http.post<AuthResponse>('/api/auth/local/register', payload).pipe(
      tap(res => this.authState.setSession(res.jwt, res.user))
    );
  }

  logout(): void {
    this.authState.clearSession();
  }

  forgotPassword(email: string): Observable<{ ok: boolean }> {
    return this.http.post<{ ok: boolean }>('/api/auth/forgot-password', { email });
  }

  resetPassword(code: string, password: string, passwordConfirmation: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>('/api/auth/reset-password', {
      code,
      password,
      passwordConfirmation,
    });
  }
}
