import { Injectable } from '@angular/core';
import { OAuthService, OAuthEvent } from 'angular-oauth2-oidc';
import { authConfig } from '../config/auth.config';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private isAuthenticatedSubject = new BehaviorSubject<boolean>(false);
  public isAuthenticated$ = this.isAuthenticatedSubject.asObservable();

  constructor(private oauthService: OAuthService) {
    this.initializeAuth();
  }

  private initializeAuth(): void {
    // Configure OAuth service
    this.oauthService.configure(authConfig);

    // Load discovery document and try to restore token
    this.oauthService
      .loadDiscoveryDocument()
      .then((doc) => {
        console.log('Discovery document loaded:', doc);
        // Try to restore token from storage
        return this.oauthService.tryLogin();
      })
      .then((result) => {
        console.log('Login attempt result:', result);
        const isAuthenticated = this.oauthService.hasValidAccessToken();
        console.log('Is authenticated:', isAuthenticated);
        this.isAuthenticatedSubject.next(isAuthenticated);
      })
      .catch((err) => {
        console.error('Auth initialization failed:', err);
        console.error('Error details:', {
          message: err.message,
          status: err.status,
          error: err.error
        });
        this.isAuthenticatedSubject.next(false);
      });

    // Listen to OAuth events
    this.oauthService.events.subscribe((event: OAuthEvent) => {
      console.log('OAuth Event:', event.type, event);
      
      if (event.type === 'token_received') {
        console.log('Token received successfully');
        const isAuthenticated = this.oauthService.hasValidAccessToken();
        console.log('Is authenticated after token:', isAuthenticated);
        this.isAuthenticatedSubject.next(isAuthenticated);
      } else if (event.type === 'token_error') {
        console.error('Token error:', event);
        this.isAuthenticatedSubject.next(false);
      } else if (event.type === 'token_refresh_error') {
        console.error('Token refresh error:', event);
      } else if (event.type === 'discovery_document_load_error') {
        console.error('Discovery document load error:', event);
      } else if (event.type === 'code_error') {
        console.error('Code error:', event);
      }
    });
  }

  /**
   * Initiate OAuth login flow
   */
  login(): void {
    this.oauthService.initCodeFlow();
  }

  /**
   * Logout and clear tokens
   */
  logout(): void {
    this.oauthService.logOut();
    this.isAuthenticatedSubject.next(false);
  }

  /**
   * Get current access token
   */
  getToken(): string | null {
    const token = this.oauthService.getAccessToken();
    console.log('getToken() called - Token:', token ? `${token.substring(0, 30)}...` : 'null');
    return token;
  }

  /**
   * Check if user is authenticated
   */
  isAuthenticated(): boolean {
    const hasValid = this.oauthService.hasValidAccessToken();
    console.log('isAuthenticated() called - hasValidAccessToken:', hasValid);
    return hasValid;
  }

  /**
   * Get authenticated user claims
   */
  getUser(): any {
    return this.oauthService.getIdentityClaims();
  }

  /**
   * Get user email
   */
  getUserEmail(): string | null {
    const user = this.getUser();
    return user?.email || null;
  }

  /**
   * Get user name
   */
  getUserName(): string | null {
    const user = this.getUser();
    return user?.name || user?.preferred_username || null;
  }

  /**
   * Get user subject ID
   */
  getUserId(): string | null {
    const user = this.getUser();
    return user?.sub || null;
  }

  /**
   * Get debug info (for testing)
   */
  getDebugInfo(): any {
    return {
      hasValidAccessToken: this.oauthService.hasValidAccessToken(),
      accessToken: this.oauthService.getAccessToken(),
      identityClaims: this.oauthService.getIdentityClaims(),
      accessTokenExpiration: this.oauthService.getAccessTokenExpiration(),
      refreshToken: this.oauthService.getRefreshToken(),
      state: (this.oauthService as any).state
    };
  }
}
