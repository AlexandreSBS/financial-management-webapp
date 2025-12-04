import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { FinancialApiService, MovementType } from '../../../services/financial-api.service';

@Component({
  selector: 'app-entry-input',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './entry-input.component.html',
  styleUrl: './entry-input.component.scss'
})
export class EntryInputComponent {
  entryForm: FormGroup;
  loading = false;
  successMessage = '';
  errorMessage = '';
  MovementType = MovementType;

  constructor(
    private formBuilder: FormBuilder,
    private apiService: FinancialApiService,
    private router: Router
  ) {
    this.entryForm = this.formBuilder.group({
      type: [MovementType.Income, Validators.required],
      description: ['', [Validators.required, Validators.minLength(3)]],
      amount: ['', [Validators.required, Validators.min(0.01)]],
      category: ['Other', Validators.required],
      tags: [''],
      date: [new Date().toISOString().split('T')[0], Validators.required]
    });
  }

  onSubmit() {
    if (this.entryForm.valid) {
      this.loading = true;
      this.successMessage = '';
      this.errorMessage = '';

      const dateValue = this.entryForm.get('date')?.value;
      const dateObj = typeof dateValue === 'string' ? new Date(dateValue) : dateValue;

      const formData = {
        description: this.entryForm.get('description')?.value,
        amount: parseFloat(this.entryForm.get('amount')?.value),
        category: this.entryForm.get('category')?.value,
        tags: this.entryForm.get('tags')?.value,
        date: dateObj.toISOString(),
        type: this.entryForm.get('type')?.value
      };

      this.apiService.createMovement(formData).subscribe({
        next: () => {
          this.loading = false;
          const movementType = this.entryForm.get('type')?.value;
          this.successMessage = `${movementType} added successfully!`;
          this.entryForm.reset({ 
            type: MovementType.Income,
            category: 'Other',
            date: new Date().toISOString().split('T')[0]
          });
          setTimeout(() => {
            this.router.navigate(['/dashboard']);
          }, 1500);
        },
        error: (err: any) => {
          this.loading = false;
          this.errorMessage = 'Failed to add movement. Please try again.';
          console.error(err);
        }
      });
    } else {
      this.errorMessage = 'Please fill in all required fields correctly.';
    }
  }

  goBack() {
    this.router.navigate(['/dashboard']);
  }
}
