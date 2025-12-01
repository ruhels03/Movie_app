import React, { createContext, useContext, useState } from "react";

export const BEARER_TOKEN =
  "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkMjQ0YmQ2NzczODVkOWI5ZGM2YjRmMTA0Y2M2MTNmYSIsIm5iZiI6MTc2MTkxOTE1MS44MTc5OTk4LCJzdWIiOiI2OTA0YzBhZjBjMWJkMGE1MjVmOTIyZGMiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.YdD04kvFmveGdinjA4mZ1sZ8HBNR9g_hQwJ195_tD7M";

export const BASE_URL = "https://api.themoviedb.org/3";

// Create context
const MovieContext = createContext();

// Provider component
export const MovieProvider = ({ children }) => {
  const [movieDetails, setMovieDetails] = useState(null);

  // Fetch movie details
  const fetchMovieDetails = async (id) => {
    try {
      const response = await fetch(
        `${BASE_URL}/movie/${id}?language=en-US&append_to_response=videos`,
        {
          method: "GET",
          headers: {
            accept: "application/json",
            Authorization: `Bearer ${BEARER_TOKEN}`,
          },
        }
      );

      if (!response.ok) throw new Error("Failed to fetch movie details");

      const data = await response.json();
      setMovieDetails(data);

    } catch (error) {
      console.error("Error fetching movie details:", error);
      setMovieDetails(null);
    }
  };

  return (
    <MovieContext.Provider value={{ movieDetails, fetchMovieDetails }}>
      {children}
    </MovieContext.Provider>
  );
};

// Custom hook
const useMovieContext = () => {
  const context = useContext(MovieContext);
  if (!context) {
    throw new Error("useMovieContext must be used inside MovieProvider");
  }
  return context;
};

export default useMovieContext;
