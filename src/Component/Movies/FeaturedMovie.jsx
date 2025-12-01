import "./FeaturedMovie.css";
import { IMAGE_BASE_URL } from "../Token/Token";
import { FaArrowRight } from "react-icons/fa";

export default function FeaturedMovie({ movie }) {
  return (
    <section
      className="featured"
      style={{
        backgroundImage: `url(${IMAGE_BASE_URL}original${movie.backdrop_path})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="featured-header">
        <h2>{movie.title}</h2>
        <div className="featured-info">
          <span>Language:{movie.original_language?.toUpperCase()}</span>
          <span>Release:{movie.release_date}</span>
          <span>Rating:{movie.vote_average}⭐</span>
        </div>

        <div className="featured-body">
          <p>{movie.overview}</p>
          <button className="btn btn-danger">
            Explore Movies
            <FaArrowRight style={{ marginLeft: "5px" }} />
          </button>
        </div>
      </div>
    </section>
  );
}
