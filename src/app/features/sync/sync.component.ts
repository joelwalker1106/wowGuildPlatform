import { Component, OnInit, inject, signal } from '@angular/core';

import { GuildApi } from '../../core/guild-api.service';
import { SyncRun, SyncStatus } from '../../core/models';

const STATUS_LABEL: Record<SyncStatus, string> = {
  received: '已接收',
  validated: '已驗證',
  committed: '已寫入',
  failed: '失敗',
};

@Component({
  selector: 'app-sync',
  templateUrl: './sync.component.html',
  styleUrl: './sync.component.css',
  standalone: false,
})
export class SyncPage implements OnInit {
  private readonly api = inject(GuildApi);

  readonly loading = signal(true);
  readonly error = signal(false);
  readonly runs = signal<SyncRun[]>([]);

  ngOnInit(): void {
    this.api.syncRuns().subscribe({
      next: (result) => {
        this.runs.set(result.items);
        this.loading.set(false);
      },
      error: () => {
        this.error.set(true);
        this.loading.set(false);
      },
    });
  }

  statusLabel(status: SyncStatus): string {
    return STATUS_LABEL[status];
  }
}
