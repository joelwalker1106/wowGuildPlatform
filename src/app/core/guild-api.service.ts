import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { HealthResponse, MemberList, Overview, SyncRunList } from './models';

@Injectable({ providedIn: 'root' })
export class GuildApi {
  private readonly http = inject(HttpClient);

  health(): Observable<HealthResponse> {
    return this.http.get<HealthResponse>('/health');
  }

  overview(): Observable<Overview> {
    return this.http.get<Overview>('/api/v1/overview');
  }

  members(): Observable<MemberList> {
    return this.http.get<MemberList>('/api/v1/members');
  }

  syncRuns(): Observable<SyncRunList> {
    return this.http.get<SyncRunList>('/api/v1/sync-runs');
  }
}
