// Shared domain types for Run-OutApp

export interface Track {
  videoId: string;
  title: string;
  artist: string;
  cover: string;
  durationSec: number;
}

export type SourceType = 'song' | 'album' | 'playlist';

export interface Source {
  id: string;
  type: SourceType;
  title: string;
  artist?: string;
  cover?: string;
}
