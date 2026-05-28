import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "../axios";

const FALLBACK_IMG =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 300'><rect width='100%' height='100%' fill='%23222'/><text x='50%' y='50%' fill='%23888' font-family='sans-serif' font-size='14' text-anchor='middle' dominant-baseline='middle'>No Image</text></svg>";

const Row = ({ title, fetchUrl, isLargeRow = false }) => {
  const [movies, setMovies] = useState([]);
  const navigate = useNavigate();
  const scrollRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    const getMovies = async () => {
      try {
        const response = await axios.get(fetchUrl);
        if (!cancelled) setMovies(response.data.results || []);
      } catch (error) {
        console.error("Fetch error:", error);
      }
    };
    getMovies();
    return () => {
      cancelled = true;
    };
  }, [fetchUrl]);

  const handleClick = (movie) => {
    // TMDB items expose `media_type` for trending; otherwise infer by `title` (movie) vs `name` (tv)
    const type =
      movie.media_type === "tv" || (!movie.title && movie.name) ? "tv" : "movie";
    navigate(`/${type}/${movie.id}`);
  };

  const scroll = (direction) => {
    const el = scrollRef.current;
    if (!el) return;
    const amount = el.clientWidth * 0.8;
    el.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  if (!movies.length) return null;

  return (
    <div className="text-white px-[3%] py-3 group/row relative">
      <h2 className="text-lg md:text-xl font-bold mb-2">{title}</h2>

      {/* Scroll buttons */}
      <button
        type="button"
        aria-label="Scroll left"
        onClick={() => scroll("left")}
        className="absolute left-0 top-1/2 -translate-y-1/2 z-10 h-[60%] px-2 bg-black/50 text-white opacity-0 group-hover/row:opacity-100 transition cursor-pointer hover:bg-black/70"
      >
        &lsaquo;
      </button>
      <button
        type="button"
        aria-label="Scroll right"
        onClick={() => scroll("right")}
        className="absolute right-0 top-1/2 -translate-y-1/2 z-10 h-[60%] px-2 bg-black/50 text-white opacity-0 group-hover/row:opacity-100 transition cursor-pointer hover:bg-black/70"
      >
        &rsaquo;
      </button>

      <div
        ref={scrollRef}
        className="flex gap-2 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {movies.map((movie) => {
          const path = isLargeRow ? movie.poster_path : movie.backdrop_path || movie.poster_path;
          if (!path) return null;
          return (
            <div
              key={movie.id}
              onClick={() => handleClick(movie)}
              className={`shrink-0 cursor-pointer transition-transform duration-300 hover:scale-105 ${
                isLargeRow ? "w-[150px] md:w-[180px]" : "w-[220px] md:w-[260px]"
              }`}
            >
              <img
                src={`https://image.tmdb.org/t/p/w500${path}`}
                alt={movie.title || movie.name}
                onError={(e) => {
                  e.currentTarget.src = FALLBACK_IMG;
                }}
                className="rounded w-full h-full object-cover"
              />
              <p className="text-xs md:text-sm mt-1 truncate">
                {movie.title || movie.name}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Row;
