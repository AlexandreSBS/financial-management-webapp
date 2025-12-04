import { Injectable } from '@angular/core';
import {
  HttpInterceptor,
  HttpRequest,
  HttpHandler,
  HttpEvent,
} from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from '../services/auth.service';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  constructor(private authService: AuthService) {}

  intercept(
    req: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    console.log('=== AuthInterceptor Called ===');
    console.log('Request URL:', req.url);
    console.log('Request method:', req.method);
    
    // Get the auth token
    const token = this.authService.getToken();
    const isAuth = this.authService.isAuthenticated();
    
    console.log('Token present:', !!token);
    console.log('Is authenticated:', isAuth);
    console.log('Token preview:', token ? token.substring(0, 50) + '...' : 'null');

    // Only add token to API requests (not to OAuth provider requests)
    if (
      token &&
      (req.url.includes('http://localhost:5146') ||
        req.url.includes('https://localhost:7146'))
    ) {
      console.log('✅ Adding Bearer token to request');
      // Clone request and add Authorization header
      req = req.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`,
        },
      });
    } else {
      console.log('❌ Not adding token');
      if (!token) console.log('   Reason: No token');
      if (!req.url.includes('localhost:5146') && !req.url.includes('localhost:7146')) {
        console.log('   Reason: URL does not match API endpoint');
      }
    }

    return next.handle(req);
  }
}
