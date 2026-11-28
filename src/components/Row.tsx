import React, { useState } from 'react';
import "../styles/Row.css";
import { Movie } from '../types/index.ts';
import { useNavigate } from 'react-router-dom';
import movieTrailer from "movie-trailer";
import YouTube, {YouTubeProps} from 'react-youtube';

interface RowProps {
  title?: string;
  movies?: Movie[];
  isLarge?: boolean;
}

interface MovieClickedProps {
  event: React.MouseEvent<HTMLImageElement>;
  movie: Movie
}

const Row = ({ title, movies, isLarge }: RowProps) => {
  const [movie, setMovie] = useState<Partial<Movie>>({})
  const [showBanner, setShowBanner] = useState(false);
  const [trailerUrl, setTrailerUrl] = useState("");

  const navigate = useNavigate()

  const handleMovieClick = (movieClickedProps: MovieClickedProps) => {
    setMovie(movieClickedProps.movie)
    setShowBanner(!showBanner)
  }

  const handleViewClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    navigate(`/movie/${movie.movie_id}`, { state: { movie: movie } })
  }

  const handlePlayClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    if (trailerUrl) {
      setTrailerUrl("")
    } else {
      movieTrailer(movie.title || "").then()
    }
  }

  return (
    <div className='row'>
      <h2>{title}</h2>
      <div className="row_posters">
        {movies === undefined || movies.length === 0 ?
          <span> No Movies Found</span>
          : movies.map((movie) => (
            <img key={movie.movie_id}
              className={`row_poster ${isLarge && "row_posterLarge"}`}
              src={isLarge ? movie.poster : movie.backdrop_poster}
              alt={movie.title}
              onClick={(event) => handleMovieClick({ event, movie })}
            />
          ))
        }
      </div>
      {showBanner && (
        <div className="movie_options">
          <button className="movie_button" onClick={(e) => handlePlayClick(e)}>Play</button>
          <button className="movie_button" onClick={(e) => handleViewClick(e)}>View</button>
        </div>
      )}
    </div>
  )
}

export default Row
