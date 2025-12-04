import { AuthConfig } from 'angular-oauth2-oidc';

// Duende IdentityServer Configuration
// IdentityServer running on http://localhost:5001 (development)
// Production: update issuer to your IdentityServer instance

export const authConfig: AuthConfig = {
  clientId: 'financial-app',
  redirectUri: window.location.origin + '/dashboard',
  
  // Duende IdentityServer instance
  issuer: 'http://localhost:5001',
  
  // Scopes to request from IdentityServer
  scope: 'openid profile email financial-api',
  
  // OAuth2 response type
  responseType: 'code',
  
  // Try without PKCE first to diagnose token endpoint issue
  disablePKCE: true,
  
  // Development settings
  requireHttps: false, // Set to true in production
  showDebugInformation: true,
  
  // Disable silent refresh for now - focus on getting the main flow working
  useSilentRefresh: false,
};
