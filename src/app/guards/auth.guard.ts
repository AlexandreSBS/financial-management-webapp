import { Injectable } from '@angular/core';
import {
  CanActivate,
  ActivatedRouteSnapshot,
  RouterStateSnapshot,
  Router,
} from '@angular/router';
import { AuthService } from '../services/auth.service';
import { Observable } from 'rxjs';
import { map, take } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Observable<boolean> | boolean {
    console.log('AuthGuard - Checking authentication');
    
    // Check synchronously first
    if (this.authService.isAuthenticated()) {
      console.log('AuthGuard - User is authenticated');
      return true;
    }

    // Check via the observable for async state
    return this.authService.isAuthenticated$.pipe(
      take(1),
      map(isAuth => {
        console.log('AuthGuard - isAuthenticated$:', isAuth);
        if (isAuth) {
          return true;
        } else {
          console.log('AuthGuard - Initiating login');
          this.authService.login();
          return false;
        }
      })
    );
  }
}
