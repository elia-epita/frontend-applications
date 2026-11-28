export interface Movie {
  movie_id: number;
  title: string;
  overview: string;
  backdrop_poster: string;
  poster: string;
  release_date: string;
}

export type MoviesByCategory = Record<string, Movie[]>
