import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';

import { SharedModule } from '../../shared/shared.module';
import { SyncRoutingModule } from './sync-routing.module';
import { SyncPage } from './sync.component';

@NgModule({
  declarations: [SyncPage],
  imports: [CommonModule, SharedModule, SyncRoutingModule],
})
export class SyncModule {}
