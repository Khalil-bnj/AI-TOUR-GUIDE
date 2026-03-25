import { Injectable, signal, computed } from '@angular/core';
import { AuthUser } from '../models/user.models';

const TOKEN_KEY = 'atg_jwt';
const USER_KEY  = 'atg_user';

@Injectable({ providedIn: 'root' })
export class AuthStateService {
  // ---- Signals ----
  readonly token  = signal<string | null>(this._loadToken());
  readonly user   = signal<AuthUser | null>(this._loadUser());

  // ---- Computed ----
  readonly isAuthenticated = computed(() => !!this.token() && !!this.user());

  // ---- Methods ----
  setSession(jwt: string, user: AuthUser): void {
    localStorage.setItem(TOKEN_KEY, jwt);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
    this.token.set(jwt);
    this.user.set(user);
  }

  clearSession(): void {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    this.token.set(null);
    this.user.set(null);
  }

  private _loadToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  private _loadUser(): AuthUser | null {
    const raw = localStorage.getItem(USER_KEY);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as AuthUser;
    } catch {
      return null;
    }
  }
}
