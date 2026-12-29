
import { useEffect, useState } from "react";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";
const IMAGE_URL = "https://image.tmdb.org/t/p/w500";
const BACKDROP_URL = "https://image.tmdb.org/t/p/original";

const categories = [
  { name: "Trending", endpoint: "/trending/movie/week" },
  { name: "Popular", endpoint: "/movie/popular" },
  { name: "Top Rated", endpoint: "/movie/top_rated" },
  { name: "Upcoming", endpoint: "/movie/upcoming" },
];

export default function App() {
  const [movies, setMovies] = useState([]);
  const [category, setCategory] = useState("Trending");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [watchlist, setWatchlist] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("cinova-watchlist")) || [];
    } catch {
      return [];
    }
  });
  const [showWatchlist, setShowWatchlist] = useState(false);

  const currentCategory = categories.find(
    (item) => item.name === category
  );

  async function loadMovies(endpoint) {
    setLoading(true);
    setError("");

    try {
      if (!API_KEY) {
        throw new Error("TMDB API key is missing. Check your .env file.");
      }

      const response = await fetch(
        `${BASE_URL}${endpoint}?api_key=${API_KEY}&language=en-US&page=1`
      );

      if (!response.ok) {
        throw new Error("Unable to load movies. Please try again.");
      }

      const data = await response.json();
      setMovies(data.results || []);
    } catch (err) {
      setError(err.message);
      setMovies([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadMovies(currentCategory.endpoint);
  }, [category]);

  async function handleSearch(e) {
    e.preventDefault();

    if (!search.trim()) {
      loadMovies(currentCategory.endpoint);
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(search)}`
      );

      if (!response.ok) throw new Error("Search failed.");

      const data = await response.json();
      setMovies(data.results || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function openMovie(movie) {
    setSelectedMovie({ ...movie, loadingDetails: true });

    try {
      const response = await fetch(
        `${BASE_URL}/movie/${movie.id}?api_key=${API_KEY}&append_to_response=credits,videos`
      );

      if (!response.ok) throw new Error("Could not load movie details.");

      const details = await response.json();
      setSelectedMovie(details);
    } catch {
      setSelectedMovie(movie);
    }
  }

  function toggleWatchlist(movie) {
    const exists = watchlist.some((item) => item.id === movie.id);

    const updated = exists
      ? watchlist.filter((item) => item.id !== movie.id)
      : [...watchlist, movie];

    setWatchlist(updated);
    localStorage.setItem("cinova-watchlist", JSON.stringify(updated));
  }

  const displayedMovies = showWatchlist ? watchlist : movies;

  const featuredMovie = movies.find(
    (movie) => movie.backdrop_path
  );

  return (
    <div className="cinova">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Playfair+Display:wght@600;700&display=swap');

        * { box-sizing: border-box; }
        body { margin: 0; background: #090b10; color: #f5f5f5; font-family: 'DM Sans', sans-serif; }
        button, input { font: inherit; }
        button { cursor: pointer; }
        .cinova { min-height: 100vh; background: #090b10; }
        .navbar { height: 76px; display: flex; align-items: center; justify-content: space-between; padding: 0 6%; border-bottom: 1px solid #20232c; }
        .logo { font-size: 25px; font-weight: 800; letter-spacing: 3px; color: #e9bd75; }
        .navlinks { display: flex; gap: 25px; align-items: center; }
        .navlinks button { background: none; border: none; color: #aaa; font-size: 14px; }
        .navlinks button:hover, .navlinks .active { color: #e9bd75; }
        .hero { min-height: 410px; padding: 65px 7%; display: flex; align-items: center; background-size: cover; background-position: center; position: relative; }
        .hero-content { max-width: 570px; position: relative; z-index: 1; }
        .eyebrow { color: #e9bd75; letter-spacing: 4px; font-size: 11px; font-weight: 700; }
        .hero h1 { font-family: 'Playfair Display', serif; font-size: clamp(38px, 6vw, 65px); margin: 15px 0; line-height: 1.08; }
        .hero p { color: #ccc; line-height: 1.8; max-width: 480px; font-size: 14px; }
        .gold-btn { background: #e9bd75; color: #111; border: 0; padding: 13px 22px; border-radius: 5px; font-weight: 700; margin-top: 15px; }
        .content { padding: 35px 6%; }
        .search-row { display: flex; gap: 10px; margin-bottom: 30px; }
        .search-row input { flex: 1; min-width: 0; background: #151923; color: white; border: 1px solid #292e3a; border-radius: 6px; padding: 14px; outline: none; }
        .search-row input:focus { border-color: #e9bd75; }
        .search-row button { background: #e9bd75; border: 0; border-radius: 6px; padding: 0 20px; font-weight: 700; }
        .section-head { display: flex; justify-content: space-between; align-items: center; gap: 15px; flex-wrap: wrap; margin-bottom: 22px; }
        .section-head h2 { font-family: 'Playfair Display', serif; font-size: 27px; margin: 0; }
        .tabs { display: flex; gap: 8px; flex-wrap: wrap; }
        .tab { background: #171b25; border: 1px solid #292e3a; color: #aaa; padding: 9px 14px; border-radius: 20px; font-size: 12px; }
        .tab.selected { background: #e9bd75; color: #111; border-color: #e9bd75; font-weight: 700; }
        .movie-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(155px, 1fr)); gap: 22px; }
        .movie-card { background: #121620; border-radius: 8px; overflow: hidden; transition: transform .2s; cursor: pointer; }
        .movie-card:hover { transform: translateY(-5px); }
        .poster { width: 100%; aspect-ratio: 2 / 3; object-fit: cover; display: block; background: #20232c; }
        .movie-info { padding: 12px; }
        .movie-info h3 { font-size: 14px; margin: 0 0 8px; }
        .movie-meta { display: flex; justify-content: space-between; color: #999; font-size: 11px; }
        .rating { color: #e9bd75; }
        .card-actions { display: flex; gap: 8px; margin-top: 12px; }
        .card-actions button { flex: 1; border: 1px solid #343947; background: transparent; color: #ddd; border-radius: 4px; padding: 7px 3px; font-size: 11px; }
        .card-actions button:hover { border-color: #e9bd75; color: #e9bd75; }
        .message { text-align: center; color: #aaa; padding: 55px 10px; }
        .modal-backdrop { position: fixed; inset: 0; background: #000c; z-index: 10; display: grid; place-items: center; padding: 18px; overflow-y: auto; }
        .modal { background: #151923; width: 100%; max-width: 750px; max-height: 90vh; overflow-y: auto; border-radius: 10px; position: relative; }
        .modal-image { width: 100%; height: 260px; object-fit: cover; display: block; }
        .modal-body { padding: 25px; }
        .modal-body h2 { font-family: 'Playfair Display', serif; font-size: 30px; margin: 0 0 10px; }
        .modal-body p { color: #bbb; line-height: 1.8; font-size: 14px; }
        .close { position: absolute; right: 14px; top: 14px; background: #111d; border: 0; color: white; border-radius: 50%; width: 36px; height: 36px; font-size: 20px; }
        .footer { border-top: 1px solid #20232c; padding: 25px 6%; color: #777; text-align: center; font-size: 12px; margin-top: 40px; }
        @media(max-width: 600px) {
          .navbar { padding: 0 5%; height: 65px; }
          .logo { font-size: 20px; }
          .navlinks { gap: 12px; }
          .navlinks button { font-size: 11px; }
          .hero { min-height: 350px; padding: 45px 6%; }
          .content { padding: 28px 5%; }
          .movie-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 13px; }
          .section-head h2 { font-size: 23px; }
          .modal-image { height: 190px; }
        }
      `}</style>

      <header className="navbar">
        <div className="logo">CINOVA.</div>
        <nav className="navlinks">
          <button
            className={!showWatchlist ? "active" : ""}
            onClick={() => setShowWatchlist(false)}
          >
            Discover
          </button>
          <button
            className={showWatchlist ? "active" : ""}
            onClick={() => setShowWatchlist(true)}
          >
            My List ({watchlist.length})
          </button>
        </nav>
      </header>

      {!showWatchlist && (
        <section
          className="hero"
          style={{
            backgroundImage: featuredMovie
              ? `linear-gradient(90deg,#090b10 10%,#090b10dd 48%,#090b1044),url(${BACKDROP_URL}${featuredMovie.backdrop_path})`
              : "linear-gradient(120deg,#171b25,#090b10)",
          }}
        >
          <div className="hero-content">
            <div className="eyebrow">DISCOVER YOUR NEXT FAVORITE</div>
            <h1>Stories worth<br />staying for.</h1>
            <p>
              Explore films, discover new worlds and find
              your next unforgettable movie experience.
            </p>
            {featuredMovie && (
              <button
                className="gold-btn"
                onClick={() => openMovie(featuredMovie)}
              >
                Explore Featured Movie
              </button>
            )}
          </div>
        </section>
      )}

      <main className="content">
        <form className="search-row" onSubmit={handleSearch}>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search movies..."
          />
          <button type="submit">Search</button>
        </form>

        <div className="section-head">
          <h2>{showWatchlist ? "My Watchlist" : "Explore Movies"}</h2>
          {!showWatchlist && (
            <div className="tabs">
              {categories.map((item) => (
                <button
                  key={item.name}
                  className={`tab ${category === item.name ? "selected" : ""}`}
                  onClick={() => {
                    setCategory(item.name);
                    setSearch("");
                  }}
                >
                  {item.name}
                </button>
              ))}
            </div>
          )}
        </div>

        {loading ? (
          <div className="message">Discovering movies...</div>
        ) : error ? (
          <div className="message">{error}</div>
        ) : displayedMovies.length === 0 ? (
          <div className="message">
            {showWatchlist
              ? "Your watchlist is empty. Save a movie to find it here."
              : "No movies found. Try another search."}
          </div>
        ) : (
          <div className="movie-grid">
            {displayedMovies.map((movie) => (
              <article
                className="movie-card"
                key={movie.id}
                onClick={() => openMovie(movie)}
              >
                <img
                  className="poster"
                  src={
                    movie.poster_path
                      ? `${IMAGE_URL}${movie.poster_path}`
                      : "https://placehold.co/400x600/151923/e9bd75?text=CINOVA"
                  }
                  alt={movie.title}
                  loading="lazy"
                />
                <div className="movie-info">
                  <h3>{movie.title}</h3>
                  <div className="movie-meta">
                    <span>
                      {movie.release_date?.slice(0, 4) || "Unknown"}
                    </span>
                    <span className="rating">
                      ★ {movie.vote_average?.toFixed(1) || "N/A"}
                    </span>
                  </div>
                  <div className="card-actions">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleWatchlist(movie);
                      }}
                    >
                      {watchlist.some((item) => item.id === movie.id)
                        ? "Saved ✓"
                        : "+ My List"}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>

      {selectedMovie && (
        <div
          className="modal-backdrop"
          onClick={() => setSelectedMovie(null)}
        >
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button
              className="close"
              onClick={() => setSelectedMovie(null)}
            >
              ×
            </button>

            <img
              className="modal-image"
              src={
                selectedMovie.backdrop_path
                  ? `${BACKDROP_URL}${selectedMovie.backdrop_path}`
                  : "https://placehold.co/900x400/151923/e9bd75?text=CINOVA"
              }
              alt=""
            />

            <div className="modal-body">
              <div className="eyebrow">MOVIE DETAILS</div>
              <h2>{selectedMovie.title}</h2>
              <div className="movie-meta">
                <span>{selectedMovie.release_date || "Release date unavailable"}</span>
                <span className="rating">
                  ★ {selectedMovie.vote_average?.toFixed(1) || "N/A"}
                </span>
              </div>

              <p>
                {selectedMovie.overview ||
                  "No movie description is currently available."}
              </p>

              {selectedMovie.loadingDetails ? (
                <p>Loading more details...</p>
              ) : (
                <>
                  <p>
                    Runtime: {selectedMovie.runtime
                      ? `${selectedMovie.runtime} minutes`
                      : "Not available"}
                  </p>
                  <p>
                    Genres: {selectedMovie.genres?.map((g) => g.name).join(", ") || "Not available"}
                  </p>
                  <p>
                    Cast: {selectedMovie.credits?.cast
                      ?.slice(0, 5)
                      .map((person) => person.name)
                      .join(", ") || "Not available"}
                  </p>
                </>
              )}

              <button
                className="gold-btn"
                onClick={() => toggleWatchlist(selectedMovie)}
              >
                {watchlist.some((item) => item.id === selectedMovie.id)
                  ? "Remove from My List"
                  : "Add to My List"}
              </button>
            </div>
          </div>
        </div>
      )}

      <footer className="footer">
        CINOVA © 2026 · Discover. Explore. Connect.
        <br /><br />
        Movie information and images provided by TMDB.
        This product uses the TMDB API but is not endorsed or certified by TMDB.
      </footer>
    </div>
  );
}
