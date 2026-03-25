import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class NavigationService {
  private readonly router = inject(Router);

  goToLogin(): void {
    this.router.navigate(['/auth/login']);
  }

  goToRegister(): void {
    this.router.navigate(['/auth/register']);
  }

  goToDashboard(): void {
    this.router.navigate(['/app/dashboard']);
  }

  goBack(): void {
    history.back();
  }

  navigateTo(path: string): void {
    this.router.navigate([path]);
  }
}
