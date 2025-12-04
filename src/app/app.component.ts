import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from './services/auth.service';
import { Router } from '@angular/router';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit {
  title = 'Financial.frontend';

  constructor(
    public authService: AuthService,
    private router: Router
  ) {}

  get isAuthenticated$() {
    return this.authService.isAuthenticated$;
  }

  get userName$() {
    return this.authService.isAuthenticated$.pipe(
      map(() => this.authService.getUserName())
    );
  }

  ngOnInit(): void {
    // Log auth status for debugging
    console.log('App Component Initialized');
    console.log('Auth Debug Info:', (this.authService as any).getDebugInfo());
    
    this.authService.isAuthenticated$.subscribe(isAuth => {
      console.log('Authentication status changed:', isAuth);
    });
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
