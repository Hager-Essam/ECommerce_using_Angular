import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { UserService } from '../services/user.service';

export const sellerGuard: CanActivateFn = (route, state) => {
  const userService = inject(UserService);
  const router = inject(Router);
  
  const user = userService.currentUser();
  
  // Allow sellers and admins
  if (user && (user.role === 'seller' || user.role === 'admin')) {
    return true;
  }
  
  router.navigate(['/login']);
  return false;
};
