import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from './auth.service';

export interface MonthlySummary {
  month: string;
  income?: number;
  expenses?: number;
  investments?: number;
  emergencyFundChange?: number;
}

export enum MovementType {
  Income = 'Income',
  Expense = 'Expense',
  Investment = 'Investment',
  EmergencyFund = 'EmergencyFund'
}

export interface Movement {
  id: string;
  description: string;
  date: string;
  amount: number;
  category: string;
  tags?: string;
  type: MovementType;
}

@Injectable({
  providedIn: 'root'
})
export class FinancialApiService {
  private baseUrl = 'https://localhost:7146/api';

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) { }

  /**
   * Get HTTP headers with authorization
   */
  private getHeaders(): HttpHeaders {
    const token = this.authService.getToken();
    console.log('getHeaders() - Token available:', !!token);
    
    let headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });

    if (token) {
      headers = headers.set('Authorization', `Bearer ${token}`);
      console.log('getHeaders() - Added Authorization header');
    } else {
      console.warn('getHeaders() - No token available for Authorization header');
    }

    return headers;
  }

  getMonths(): Observable<MonthlySummary[]> {
    console.log('FinancialApiService.getMonths() called');
    return this.http.get<MonthlySummary[]>(
      `${this.baseUrl}/months`,
      { headers: this.getHeaders() }
    );
  }

  getMovements(type?: MovementType): Observable<Movement[]> {
    let url = `${this.baseUrl}/movements`;
    if (type) {
      url += `?type=${type}`;
    }
    console.log('FinancialApiService.getMovements() called');
    return this.http.get<Movement[]>(
      url,
      { headers: this.getHeaders() }
    );
  }

  getMovementById(id: string): Observable<Movement> {
    console.log('FinancialApiService.getMovementById() called');
    return this.http.get<Movement>(
      `${this.baseUrl}/movements/${id}`,
      { headers: this.getHeaders() }
    );
  }

  createMovement(data: any): Observable<Movement> {
    console.log('FinancialApiService.createMovement() called');
    return this.http.post<Movement>(
      `${this.baseUrl}/movements`,
      data,
      { headers: this.getHeaders() }
    );
  }

  updateMovement(id: string, data: any): Observable<Movement> {
    console.log('FinancialApiService.updateMovement() called');
    return this.http.put<Movement>(
      `${this.baseUrl}/movements/${id}`,
      data,
      { headers: this.getHeaders() }
    );
  }

  deleteMovement(id: string): Observable<any> {
    console.log('FinancialApiService.deleteMovement() called');
    return this.http.delete(
      `${this.baseUrl}/movements/${id}`,
      { headers: this.getHeaders() }
    );
  }

  getMovementSummary(month: number = 11, year: number = 2025): Observable<any> {
    console.log('FinancialApiService.getMovementSummary() called');
    return this.http.get(
      `${this.baseUrl}/movements/summary?month=${month}&year=${year}`,
      { headers: this.getHeaders() }
    );
  }

  // Backwards compatibility methods
  addEntry(endpoint: string, data: any): Observable<any> {
    // Extract the type from endpoint path
    let type = MovementType.Expense;
    if (endpoint.includes('income')) {
      type = MovementType.Income;
    } else if (endpoint.includes('investment')) {
      type = MovementType.Investment;
    }

    const movement = {
      ...data,
      type: type
    };
    return this.createMovement(movement);
  }

  getEntries(): Observable<Movement[]> {
    return this.getMovements();
  }
}

