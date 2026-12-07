import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';

import { DashboardRoutingModule } from './dashboard-routing.module';
import { Dashboard } from './dashboard.component';

@NgModule({
  declarations: [Dashboard],
  imports: [CommonModule, DashboardRoutingModule],
})
export class DashboardModule {}
