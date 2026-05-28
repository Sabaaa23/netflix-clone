import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import instance from "../axios";
import { TMDB_HEADERS } from "../Api/tmdb";

export default function Movies() {
  const navigate = useNavigate();
  const [movies, setMovies] = useState([]);
  const [genres, setGenres] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 100;
  const pageWindowSize = 10;

  useEffect(() => {
    async function fetchGenres() {
      try {
        const response = await instance.get("/genre/movie/list?language=en", {
          headers: TMDB_HEADERS,
        });
        setGenres(response.data.genres);
      } catch (error) {
        console.error("Failed to fetch genres", error);
      }
    }

    fetchGenres();
  }, []);

  useEffect(() => {
    async function fetchMovies() {
      try {
        const genreQuery = selectedGenre ? `&with_genres=${selectedGenre}` : "";
        const response = await instance.get(
          `/discover/movie?include_adult=false&include_video=false&language=en-US&page=${currentPage}&sort_by=popularity.desc${genreQuery}`,
          { headers: TMDB_HEADERS }
        );
        setMovies(response.data.results);
      } catch (error) {
        console.error("Failed to fetch movies", error);
      }
    }

    fetchMovies();
  }, [currentPage, selectedGenre]);

  const handleGenreClick = (id) => {
    setSelectedGenre(id);
    setCurrentPage(1);
  };

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const currentWindowStart =
    Math.floor((currentPage - 1) / pageWindowSize) * pageWindowSize + 1;
  const currentWindowEnd = Math.min(
    currentWindowStart + pageWindowSize - 1,
    totalPages
  );
  const visiblePages = Array.from(
    { length: currentWindowEnd - currentWindowStart + 1 },
    (_, i) => currentWindowStart + i
  );

  return (
    <div className="bg-black pt-20 text-white min-h-screen font-[Poppins] px-[5%] py-[2%]">
      <div className="flex flex-wrap gap-2 mb-6">
        {genres.map((genre) => (
          <button
            key={genre.id}
            className={`px-3 py-1 text-sm rounded ${
              selectedGenre === genre.id ? "bg-red-600" : "bg-gray-700"
            } hover:bg-red-500 transition`}
            onClick={() => handleGenreClick(genre.id)}
          >
            {genre.name}
          </button>
        ))}
        {selectedGenre && (
          <button
            className="px-3 py-1 text-sm bg-gray-500 rounded hover:bg-gray-400"
            onClick={() => setSelectedGenre(null)}
          >
            Clear
          </button>
        )}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 cursor-pointer">
        {movies.map((movie) => (
          <div
            key={movie.id}
            className="rounded overflow-hidden"
            onClick={() => navigate(`/movie/${movie.id}`)}
          >
            <img
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={movie.title}
              className="w-full h-auto object-cover rounded hover:scale-105 transition"
            />
            <p className="mt-2 text-sm">{movie.title}</p>
          </div>
        ))}
      </div>

      <div className="flex justify-center items-center mt-6 gap-1 flex-wrap">
        <button
          className="px-2 py-1 bg-gray-700 rounded disabled:opacity-50 cursor-pointer"
          onClick={() => handlePageChange(currentWindowStart - 1)}
          disabled={currentWindowStart === 1}
        >
          &laquo;
        </button>

        {visiblePages.map((page) => (
          <button
            key={page}
            className={`px-3 py-1 cursor-pointer rounded ${
              currentPage === page ? "bg-red-600" : "bg-gray-700"
            }`}
            onClick={() => handlePageChange(page)}
          >
            {page}
          </button>
        ))}

        <button
          className="px-2 py-1 bg-gray-700 rounded disabled:opacity-50"
          onClick={() => handlePageChange(currentWindowEnd + 1)}
          disabled={currentWindowEnd >= totalPages}
        >
          &raquo;
        </button>
      </div>
    </div>
  );
}
