import { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import { fetchGenres, setupFeaturedMovie, setupNowShowing } from "./Component/Token/Token";

import Header from "./Component/Navbar/Navbar";
import Footer from "./Component/Footer/Footer";
import FeaturedMovie from "./Component/Movies/FeaturedMovie";
import NowShowing from "./Component/Movies/NowShowing";
import TrailerSection from "./Component/Trailer/TrailerSection";
import MovieDetails from "./Component/MovieDetails/MovieDetails";

function App() {
  const [featured, setFeatured] = useState(null);
  const [nowShowing, setNowShowing] = useState([]);

  useEffect(() => {
    async function loadData() {
      await fetchGenres();

      const featuredMovie = await setupFeaturedMovie();
      const movies = await setupNowShowing();

      setFeatured(featuredMovie);
      setNowShowing(movies);
    }

    loadData();
  }, []);

  return (
    <Router>
      <Header />

      <main>
        <Routes>
          {/* Home Page */}
          <Route
            path="/"
            element={
              <>
                {featured && <FeaturedMovie movie={featured} />}
                <NowShowing movies={nowShowing} />
                <TrailerSection />
              </>
            }
          />

          {/* Movie Details Page */}
          
          <Route path="/movie/:id" element={<MovieDetails />} />
        </Routes>
      </main>

      <Footer />
    </Router>
  );
}

export default App;
