import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MonthlySummary } from '../../../services/financial-api.service';

@Component({
  selector: 'app-monthly-summary',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './monthly-summary.component.html',
  styleUrl: './monthly-summary.component.scss'
})
export class MonthlySummaryComponent {
  @Input() monthData: MonthlySummary | null = null;
}
