import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { Router } from '@angular/router';
import { ToastService } from '../services/toast.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  const toastService = inject(ToastService);
  
  // Get token from localStorage
  const token = localStorage.getItem('authToken');
  
  // Clone request and add token if available
  let authReq = req;
  if (token && !req.url.includes('/auth/login') && !req.url.includes('/auth/register')) {
    authReq = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  }
  
  // Handle the request and catch errors
  return next(authReq).pipe(
    catchError((error) => {
      if (error.status === 401) {
        // Token expired or invalid
        localStorage.removeItem('authToken');
        localStorage.removeItem('user');
        toastService.show('Session expired. Please login again.', 'error');
        router.navigate(['/login']);
      } else if (error.status === 403) {
        toastService.show('You do not have permission to perform this action.', 'error');
      } else if (error.status === 404) {
        toastService.show('Resource not found.', 'error');
      } else if (error.status === 500) {
        toastService.show('Server error. Please try again later.', 'error');
      }
      
      return throwError(() => error);
    })
  );
};
