import "./NowShowing.css";
import { IMAGE_BASE_URL } from "../Token/Token";
import { FaArrowRight } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function NowShowing({ movies }) {
  const navigate = useNavigate();

  return (
    <section className="now-showing">
      <div className="title-row">
        <h5 style={{ color: "white" }}>Now Showing</h5>
        <a
          href="#"
          className="view-all"
          style={{ textDecoration: "None", color: "white" }}
        >
          View All
          <FaArrowRight style={{ marginLeft: "5px" }} />
        </a>
      </div>

      <div className="movie-grid">
        {movies.map((movie) => (
          <div
            className="movie-card"
            key={movie.id}
            onClick={() => navigate(`/movie/${movie.id}`)}
            style={{ cursor: "pointer" }}
          >
            <img
              src={`${IMAGE_BASE_URL}w500${movie.poster_path}`}
              alt={movie.title}
            />
            <h4>{movie.title}</h4>

            <div className="card-info">
              <span>Language: {movie.original_language?.toUpperCase()}</span>
              <span>Release: {movie.release_date}</span>
              <span>Rating: {movie.vote_average}⭐</span>
            </div>
          </div>
        ))}
      </div>

      <button className="btn1 btn-danger">Show more</button>
    </section>
  );
}
