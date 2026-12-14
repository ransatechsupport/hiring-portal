// SHARED FILE - Students must not edit.
import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivateFn, Router } from '@angular/router';
import { AuthService } from './auth.service';

export const roleGuard: CanActivateFn = (route: ActivatedRouteSnapshot) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (!authService.isAuthenticated()) {
    return router.createUrlTree(['/login']);
  }

  const expectedRole = route.data['role'] as string | undefined;
  const actualRole = authService.getRole();

  if (!expectedRole || actualRole === expectedRole) {
    return true;
  }

  return router.createUrlTree([actualRole === 'hr' ? '/hr' : '/applicant']);
};
