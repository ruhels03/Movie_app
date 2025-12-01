import React, { useState } from "react";
import "./TrailerSection.css";
import { FaPlay } from "react-icons/fa";

export default function TrailerSection() {
  const trailers = [
    {
      id:
      203101,
      title: "High School of the Dead: Drifters of the Dead",
      image:
        "https://image.tmdb.org/t/p/original/qXy2J2oy6JF369gZuUIQkr7MQn0.jpg",
    },
    {
      id: 
      755898,
      title: "War of the Worlds",
      image:
        "https://image.tmdb.org/t/p/original//yvirUYrva23IudARHn3mMGVxWqM.jpg",
    },
    {
      id: 
      1433719,
      title: "High Ground",
      image:
        "https://image.tmdb.org/t/p/original//cqF7xuZWbBYXWHsp1I1H5PwujPs.jpg",
    },
    {
      id: 1426968,
      title: "The Gentleman",
      image:
        "https://image.tmdb.org/t/p/original//iIIZ3qIh7A3B8Y1VVo5laFyusVV.jpg",
    },
    {
      id: 5,
      title: "Wanda Vision",
      image:
        "https://image.tmdb.org/t/p/original/glKDfE6btIRcVB5zrjspRIs4r52.jpg",
    },
  ];

  const [activeTrailer, setActiveTrailer] = useState(trailers[0]);

  return (
    <section className="trailers-section">
      <h3 className="trailers-title">Trailers</h3>

      <div className="main-trailer">
        <img src={activeTrailer.image} alt="Main Trailer" />
        <button className="play-btn">
          <FaPlay size={22} />
        </button>
      </div>

      <div className="trailer-thumbnails">
        {trailers.map((t) => (
          <div
            key={t.id}
            className={`thumb ${activeTrailer.id === t.id ? "active-thumb" : ""}`}
            onClick={() => setActiveTrailer(t)}
          >
            <img src={t.image} alt={t.title} />
            <div className="thumb-play">
              <FaPlay size={14} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
