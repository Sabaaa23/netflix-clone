import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import instance from "../axios";
import requests from "../Requests";

export default function Banner() {
  const [movies, setMovies] = useState([]);
  const [index, setIndex] = useState(0);
  const [trailerKey, setTrailerKey] = useState(null);
  const [trailerOpen, setTrailerOpen] = useState(false);
  const navigate = useNavigate();

  // Fetch Netflix Originals
  useEffect(() => {
    async function fetchData() {
      try {
        const res = await instance.get(requests.fetchNetflixOriginals);
        setMovies(res.data.results || []);
      } catch (err) {
        console.error("Banner fetch error:", err);
      }
    }
    fetchData();
  }, []);

  // Auto slide every 8 seconds (paused while trailer is open)
  useEffect(() => {
    if (!movies.length || trailerOpen) return;
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % movies.length);
    }, 8000);
    return () => clearInterval(interval);
  }, [movies, trailerOpen]);

  const movie = movies[index];

  const truncate = (str, n) =>
    str?.length > n ? str.substr(0, n - 1) + "..." : str;

  const detailType = movie?.media_type === "movie" || movie?.title ? "movie" : "tv";

  const handleMoreInfo = () => {
    if (!movie) return;
    navigate(`/${detailType}/${movie.id}`);
  };

  const handlePlay = async () => {
    if (!movie) return;
    try {
      const res = await instance.get(`/${detailType}/${movie.id}/videos?language=en-US`);
      const vids = res.data.results || [];
      const trailer =
        vids.find((v) => v.type === "Trailer" && v.site === "YouTube") ||
        vids.find((v) => v.site === "YouTube");
      if (trailer) {
        setTrailerKey(trailer.key);
        setTrailerOpen(true);
      } else {
        // Fall back to detail page if no trailer is available
        handleMoreInfo();
      }
    } catch (err) {
      console.error("Trailer fetch error:", err);
      handleMoreInfo();
    }
  };

  const closeTrailer = () => {
    setTrailerOpen(false);
    setTrailerKey(null);
  };

  if (!movie) {
    return <header className="h-[500px] bg-black" />;
  }

  return (
    <>
      <header
        className="text-white object-cover h-[80vh] min-h-[480px] relative transition-all duration-700 ease-in-out"
        style={{
          backgroundSize: "cover",
          backgroundImage: `url("https://image.tmdb.org/t/p/original${movie.backdrop_path || movie.poster_path}")`,
          backgroundPosition: "center center",
        }}
      >
        <div className="px-[5%] pt-[20vh] h-full flex flex-col justify-center bg-gradient-to-b from-black/40 via-black/10 to-black">
          <h1 className="text-3xl md:text-5xl font-bold mb-4 max-w-2xl text-left drop-shadow-lg">
            {movie?.title || movie?.name || movie?.original_name}
          </h1>
          <div className="flex gap-4 mb-4">
            <button
              onClick={handlePlay}
              className="bg-white text-black px-6 py-2 text-sm md:text-base font-semibold rounded hover:bg-gray-300 transition cursor-pointer flex items-center gap-2"
            >
              <span aria-hidden="true">&#9654;</span> Play
            </button>
            <button
              onClick={handleMoreInfo}
              className="bg-gray-700/70 text-white px-6 py-2 text-sm md:text-base font-semibold rounded hover:bg-gray-600 transition cursor-pointer"
            >
              More Info
            </button>
          </div>
          <p className="text-sm md:text-base max-w-xl leading-relaxed text-left">
            {truncate(movie?.overview, 200)}
          </p>

          {/* Slide indicators */}
          {movies.length > 1 && (
            <div className="flex gap-1 mt-6">
              {movies.slice(0, 8).map((_, i) => (
                <button
                  type="button"
                  key={i}
                  aria-label={`Go to slide ${i + 1}`}
                  onClick={() => setIndex(i)}
                  className={`h-1 rounded transition-all cursor-pointer ${
                    i === index % 8 ? "w-8 bg-red-600" : "w-4 bg-white/40"
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </header>

      {trailerOpen && trailerKey && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={closeTrailer}
        >
          <div
            className="relative w-full max-w-4xl aspect-video"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={closeTrailer}
              aria-label="Close trailer"
              className="absolute -top-10 right-0 text-white text-2xl cursor-pointer hover:text-red-500"
            >
              &times;
            </button>
            <iframe
              title="Trailer"
              width="100%"
              height="100%"
              src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1`}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="rounded"
            />
          </div>
        </div>
      )}
    </>
  );
}
