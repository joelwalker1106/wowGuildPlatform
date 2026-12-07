import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { SyncPage } from './sync.component';

const routes: Routes = [{ path: '', component: SyncPage }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SyncRoutingModule {}
