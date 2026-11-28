import React from 'react'
import { Movie } from '../types/index.ts'

const Card = ({ movie, isLarge }: { movie: Movie, isLarge: boolean | undefined }) => {
  return (
    <img key={movie.movie_id}
      className={`row_poster ${isLarge && "row_posterLarge"}`}
      src={isLarge ? movie.poster : movie.backdrop_poster}
      alt={movie.title}
    />
  )
}

export default Card
