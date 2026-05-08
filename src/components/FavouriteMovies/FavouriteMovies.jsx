import React from 'react'
import { useFavourite } from '../../context/FavouriteContext';
import MovieCard from '../AllMovies/MovieCard';

const FavouriteMovies = () => {
  const { favourites } = useFavourite();
console.log("favourites:", favourites);
  return (
      <section className="all-movies min-h-[500px]">
        <ul>
          {favourites.map((movie) => (
            <li key={movie.id}>
              <MovieCard movie={movie} />
            </li>
          ))}
        </ul>
      </section>
  )
}

export default FavouriteMovies