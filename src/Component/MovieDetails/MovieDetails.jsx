import { useParams } from "react-router-dom";
import { useEffect } from "react";
import useMovieContext from "./MovieContext";
import ChooseMovieDate from './ChooseMovieDate';
import SimilarMovies from "./SimilarMovies";
import"./MovieDetails.css";


const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/original";

const MovieDetails = () => {
  const { id } = useParams();
  const { fetchMovieDetails, movieDetails } = useMovieContext();

  useEffect(() => {
    if (id) fetchMovieDetails(id);
  }, [id]);

  if (!movieDetails) {
    return <p className="text-center text-white pt-20">Loading...</p>;
  }

  return (
    <div className="pt-20 pb-10 px-4">

    
      <div
        className="featured2 w-full h-[400px] rounded-xl bg-cover bg-center mb-10"
        style={{
          backgroundImage: `url(${IMAGE_BASE_URL + movieDetails.backdrop_path})`,backgroundSize:'cover',
        }}
      ></div>

      <div className="color max-w-5xl mx-auto">

  
        <h1 className=" featured2-header text-4xl font-bold mb-4">{movieDetails.title}</h1>

      
        <p className="featured2-body text-lg text-gray-300 mb-6">{movieDetails.overview}</p>

      
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-gray-400 mb-10">

          <div>
            <h4 className="font-semibold text-white">Rating</h4>
            <p>{movieDetails.vote_average}/10</p>
          </div>

          <div>
            <h4 className="font-semibold text-white">Language</h4>
            <p>{movieDetails.original_language.toUpperCase()}</p>
          </div>

          <div>
            <h4 className="font-semibold text-white">Runtime</h4>
            <p>{movieDetails.runtime} minutes</p>
          </div>

          <div className="similar">
            <h4 className="font-semibold text-white">Genres</h4>
            <p>{movieDetails.genres.map(g => g.name).join(", ")}</p>
          </div>

        </div>

       
        <ChooseMovieDate movieId={id} />
        <SimilarMovies genre={movieDetails.genres?.[0]?.id} />

      </div>
    </div>
  );
};

export default MovieDetails;
