import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { BASE_URL, BEARER_TOKEN, IMAGE_BASE_URL } from "../Token/Token";

export default function SimilarMovies({ genre }) {
  const [similar, setSimilar] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (!genre) return;

    async function fetchSimilar() {
      try {
        const response = await fetch(
          `${BASE_URL}/discover/movie?with_genres=${genre}&page=1`,
          {
            method: "GET",
            headers: {
              accept: "application/json",
              Authorization: `Bearer ${BEARER_TOKEN}`,
            },
          }
        );

        const data = await response.json();
        setSimilar(data.results.slice(0, 10));
      } catch (error) {
        console.error("Error fetching similar movies:", error);
      }
    }

    fetchSimilar();
  }, [genre]);

  return (
    <div style={{ marginTop: "50px", color: "white" }}>
      <h2 style={{ marginBottom: "20px" }}>Similar Movies</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
          gap: "20px",
        }}
      >
        {similar.map((movie) => (
          <div
            key={movie.id}
            onClick={() => navigate(`/movie/${movie.id}`)}
            style={{
  
              cursor: "pointer",
              background: "#1a1a1a",
              borderRadius: "20px",
              padding: "10px",
              textAlign: "center",
              height:"350px",
              width:'170px'
             

            }}
          >
            <img
              src={`${IMAGE_BASE_URL}w300${movie.poster_path}`}
              style={{
                width: "100%",
                height: "220px",
                objectFit: "cover",
                borderRadius: "8px",
          
              }}
            />
            <h4 style={{ marginTop: "10px" }}>{movie.title}</h4>
            <p style={{ color: "gray" }}>⭐ {movie.vote_average}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
