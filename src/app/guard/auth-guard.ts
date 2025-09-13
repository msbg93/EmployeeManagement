import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  
  const loggedInUser = localStorage.getItem('loggedInUser');
  const router = inject(Router);

  if(loggedInUser != null) {
    return true;
  }
  else {
    router.navigateByUrl('login');
    return false;
  }
};
