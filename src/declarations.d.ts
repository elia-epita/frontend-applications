declare module '*.css';

// src/movie-trailer.d.ts
declare module 'movie-trailer' {
  interface MovieTrailerOptions {
    year?: number | string;
    videoType?: 'Trailer' | 'Teaser' | 'Clip' | 'Featurette' | 'Behind the Scenes' | 'Bloopers';
    id?: boolean;
    multi?: boolean;
    apiKey?: string;
    language?: string;
  }

  function movieTrailer(
    name: string,
    options?: MovieTrailerOptions,
    callback?: (error: Error | null, url: string | string[] | null) => void
  ): Promise<string | string[] | null>;

  export = movieTrailer;
}

