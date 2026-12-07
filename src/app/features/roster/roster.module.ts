import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';

import { SharedModule } from '../../shared/shared.module';
import { RosterRoutingModule } from './roster-routing.module';
import { RosterPage } from './roster.component';

@NgModule({
  declarations: [RosterPage],
  imports: [CommonModule, SharedModule, RosterRoutingModule],
})
export class RosterModule {}
