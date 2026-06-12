import React from "react";
import MovieCard from "./MovieCard";

const MovieList = ({ title, movies }) => {
  if (!movies || movies.length === 0) return null;

  return (
    <div className="px-6 py-2">
      <h1 className="  text-white text-xl font-bold mb-2">{title}</h1>
      <div className="flex overflow-x-scroll scrollbar-hide gap-2">
        <div className="flex">
          {movies
            ?.filter((movie) => movie && movie.poster_path && movie.title)
            .map((movie) => (
              <MovieCard key={movie.id} posterPath={movie.poster_path} title={movie.title}/>
            ))}
        </div>
      </div>
    </div>
  );
};

export default MovieList;
