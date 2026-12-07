import { CommonModule } from '@angular/common';
import { Component, OnInit, computed, inject, signal } from '@angular/core';

import { GuildApi } from '../../core/guild-api.service';
import { Overview } from '../../core/models';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
  standalone: false,
})
export class Dashboard implements OnInit {
  private readonly api = inject(GuildApi);

  readonly apiStatus = signal('檢查中');
  readonly overview = signal<Overview | null>(null);
  readonly loadError = signal(false);
  readonly databaseLabel = computed(() => {
    const overview = this.overview();
    if (!overview) {
      return '—';
    }
    return overview.database === 'postgresql' ? 'PostgreSQL' : overview.database;
  });
  readonly syncLabel = computed(() => {
    const overview = this.overview();
    if (!overview) {
      return '—';
    }
    return overview.sync === 'local-agent-https' ? 'Local Agent → HTTPS' : overview.sync;
  });
  readonly rosterLabel = computed(() => {
    const overview = this.overview();
    if (!overview) {
      return '—';
    }
    return overview.roster_imported ? '已匯入' : '尚未匯入';
  });

  ngOnInit(): void {
    this.api.health().subscribe({
      next: (health) => {
        this.apiStatus.set(health.status === 'ok' ? '連線正常' : health.status);
      },
      error: () => {
        this.apiStatus.set('無法連線');
        this.loadError.set(true);
      },
    });

    this.api.overview().subscribe({
      next: (overview) => {
        this.overview.set(overview);
      },
      error: () => {
        this.loadError.set(true);
      },
    });
  }
}
