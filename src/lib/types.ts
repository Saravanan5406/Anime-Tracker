
export type WatchlistStatus =
  | 'Watching'
  | 'Completed'
  | 'On Hold'
  | 'Dropped'
  | 'Plan to Watch';

export type ShowType = 'Anime' | 'TV Show';

export interface Episode {
  episodeNumber: number;
  title: string;
  watched: boolean;
}

export interface Season {
  seasonNumber: number;
  episodes: Episode[];
}

export interface Show {
  id: string;
  title: string;
  type: ShowType;
  coverImage: string;
  status: WatchlistStatus;
  rating?: number;
  genre: string[];
  releaseYear: number;
  streamingLink?: string;
  synopsis?: string;
  seasons: Season[];
}
