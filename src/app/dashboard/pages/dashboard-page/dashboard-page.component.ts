import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FinancialApiService, MonthlySummary } from '../../../services/financial-api.service';
import { AuthService } from '../../../services/auth.service';
import { MonthlySummaryComponent } from '../../components/monthly-summary/monthly-summary.component';

@Component({
  selector: 'app-dashboard-page',
  standalone: true,
  imports: [CommonModule, RouterModule, MonthlySummaryComponent],
  templateUrl: './dashboard-page.component.html',
  styleUrl: './dashboard-page.component.scss'
})
export class DashboardPageComponent implements OnInit {
  months: MonthlySummary[] = [];
  loading = true;
  error: string | null = null;

  constructor(
    private apiService: FinancialApiService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    console.log('Dashboard - Component initialized');
    console.log('Dashboard - Is authenticated:', this.authService.isAuthenticated());
    
    // Wait for authentication to be ready
    this.authService.isAuthenticated$.subscribe(isAuth => {
      console.log('Dashboard - Authentication status:', isAuth);
      if (isAuth) {
        this.loadMonths();
      } else {
        console.log('Dashboard - User not authenticated, redirecting to login');
        this.error = 'Not authenticated. Redirecting to login...';
        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 2000);
      }
    });
  }

  loadMonths(): void {
    console.log('Dashboard - Loading months data');
    this.loading = true;
    this.error = null;
    this.apiService.getMonths().subscribe({
      next: (data: MonthlySummary[]) => {
        console.log('Dashboard - Months data loaded:', data);
        this.months = data;
        this.loading = false;
      },
      error: (err: any) => {
        console.error('Dashboard - Error loading months:', err);
        this.error = 'Failed to load months data';
        this.loading = false;
      }
    });
  }

  goToEntries(): void {
    this.router.navigate(['/dashboard']);
  }

  goBack(): void {
    this.router.navigate(['/dashboard']);
  }
}
