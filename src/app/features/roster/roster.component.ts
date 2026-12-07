import { Component, OnInit, inject, signal } from '@angular/core';

import { GuildApi } from '../../core/guild-api.service';
import { GuildMember } from '../../core/models';

@Component({
  selector: 'app-roster',
  templateUrl: './roster.component.html',
  styleUrl: './roster.component.css',
  standalone: false,
})
export class RosterPage implements OnInit {
  private readonly api = inject(GuildApi);

  readonly loading = signal(true);
  readonly error = signal(false);
  readonly imported = signal(false);
  readonly members = signal<GuildMember[]>([]);

  ngOnInit(): void {
    this.api.members().subscribe({
      next: (result) => {
        this.members.set(result.items);
        this.imported.set(result.imported);
        this.loading.set(false);
      },
      error: () => {
        this.error.set(true);
        this.loading.set(false);
      },
    });
  }
}
