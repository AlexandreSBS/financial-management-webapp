import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { FinancialApiService, MovementType, Movement } from '../../../services/financial-api.service';

@Component({
  selector: 'app-entries-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './entries-list.component.html',
  styleUrl: './entries-list.component.scss'
})
export class EntriesListComponent implements OnInit {
  movements: Movement[] = [];
  loading = true;
  errorMessage = '';
  selectedFilter: MovementType | 'all' = 'all';
  sortBy: 'date' | 'amount' = 'date';
  MovementType = MovementType;

  constructor(
    private apiService: FinancialApiService,
    private router: Router
  ) { }

  ngOnInit() {
    this.loadMovements();
  }

  loadMovements() {
    this.loading = true;
    this.errorMessage = '';
    
    this.apiService.getMovements().subscribe({
      next: (data: Movement[]) => {
        this.movements = data;
        this.loading = false;
      },
      error: (err: any) => {
        this.errorMessage = 'Failed to load movements. Please try again.';
        this.loading = false;
        console.error(err);
      }
    });
  }

  get filteredMovements(): Movement[] {
    let filtered = this.movements;

    if (this.selectedFilter !== 'all') {
      filtered = filtered.filter(m => m.type === this.selectedFilter);
    }

    if (this.sortBy === 'date') {
      filtered.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    } else if (this.sortBy === 'amount') {
      filtered.sort((a, b) => b.amount - a.amount);
    }

    return filtered;
  }

  get totalAmount(): number {
    return this.filteredMovements.reduce((sum, movement) => {
      if (movement.type === MovementType.Income) {
        return sum + movement.amount;
      } else {
        return sum - movement.amount;
      }
    }, 0);
  }

  get incomeTotal(): number {
    return this.filteredMovements
      .filter(m => m.type === MovementType.Income)
      .reduce((sum, m) => sum + m.amount, 0);
  }

  get expenseTotal(): number {
    return this.filteredMovements
      .filter(m => m.type === MovementType.Expense)
      .reduce((sum, m) => sum + m.amount, 0);
  }

  get investmentTotal(): number {
    return this.filteredMovements
      .filter(m => m.type === MovementType.Investment)
      .reduce((sum, m) => sum + m.amount, 0);
  }

  get emergencyFundTotal(): number {
    return this.filteredMovements
      .filter(m => m.type === MovementType.EmergencyFund)
      .reduce((sum, m) => sum + m.amount, 0);
  }

  setFilter(filter: MovementType | 'all') {
    this.selectedFilter = filter;
  }

  setSortBy(sort: 'date' | 'amount') {
    this.sortBy = sort;
  }

  addNewEntry() {
    this.router.navigate(['/dashboard/add-entry']);
  }

  goToDashboard() {
    this.router.navigate(['/dashboard/dashboard']);
  }

  goBack() {
    this.router.navigate(['/dashboard']);
  }

  formatCurrency(value: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(value);
  }

  formatDate(date: string | Date): string {
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    return dateObj.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  }

  getMovementIcon(type: MovementType): string {
    if (type === MovementType.Income) return '💵';
    if (type === MovementType.Expense) return '💰';
    if (type === MovementType.Investment) return '📈';
    return '🏦';
  }

  getMovementBadgeClass(type: MovementType): string {
    if (type === MovementType.Income) return 'badge-income';
    if (type === MovementType.Expense) return 'badge-expense';
    if (type === MovementType.Investment) return 'badge-investment';
    return 'badge-emergency';
  }
}
