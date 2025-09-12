export type WatchlistStatus =
  | 'Watching'
  | 'Completed'
  | 'On Hold'
  | 'Dropped'
  | 'Plan to Watch';

export type ShowType = 'Anime' | 'TV Show';

export interface Show {
  id: string;
  title: string;
  type: ShowType;
  coverImage: string;
  totalEpisodes: number;
  watchedEpisodes: number;
  status: WatchlistStatus;
  rating?: number;
  genre: string[];
  releaseYear: number;
  streamingLink?: string;
  synopsis?: string;
}
