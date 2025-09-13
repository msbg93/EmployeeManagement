import { inject } from '@angular/core';
import { CanActivateChildFn, Router } from '@angular/router';

export const authGuardChildGuard: CanActivateChildFn = (childRoute, state) => {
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
