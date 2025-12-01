import React from "react";

export default function ChooseMovieDate({ movieId }) {
  return (
    <div style={{ marginTop: "20px", color: "white" }}>
      <h2>Choose Movie Date</h2>
      <p>Movie ID: {movieId}</p>

      {/* You can add your date picker or showtime selection here */}
    </div>
  );
}
