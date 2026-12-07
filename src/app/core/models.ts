export interface HealthResponse {
  status: string;
}

export interface Overview {
  service: string;
  phase: number;
  database: string;
  sync: string;
  roster_imported: boolean;
  source_file: string;
}

export interface GuildMember {
  game_character_name: string;
  class_name: string | null;
  level: number | null;
  rank_name: string | null;
  is_online: boolean | null;
  last_seen_at: string | null;
}

export interface MemberList {
  items: GuildMember[];
  total: number;
  imported: boolean;
}

export type SyncStatus = 'received' | 'validated' | 'committed' | 'failed';

export interface SyncRun {
  id: string;
  started_at: string;
  status: SyncStatus;
  member_count: number | null;
  error_message: string | null;
}

export interface SyncRunList {
  items: SyncRun[];
  total: number;
}
