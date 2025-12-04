import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardPageComponent } from './pages/dashboard-page/dashboard-page.component';
import { EntryInputComponent } from './pages/entry-input/entry-input.component';
import { EntriesListComponent } from './pages/entries-list/entries-list.component';

const routes: Routes = [
  { path: '', component: EntriesListComponent },
  { path: 'dashboard', component: DashboardPageComponent },
  { path: 'add-entry', component: EntryInputComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DashboardRoutingModule { }
