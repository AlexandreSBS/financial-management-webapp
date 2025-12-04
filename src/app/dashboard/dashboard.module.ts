import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DashboardRoutingModule } from './dashboard-routing.module';
import { DashboardPageComponent } from './pages/dashboard-page/dashboard-page.component';
import { MonthlySummaryComponent } from './components/monthly-summary/monthly-summary.component';
import { EntryInputComponent } from './pages/entry-input/entry-input.component';


@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    DashboardRoutingModule,
    DashboardPageComponent,
    MonthlySummaryComponent,
    EntryInputComponent
  ]
})
export class DashboardModule { }
