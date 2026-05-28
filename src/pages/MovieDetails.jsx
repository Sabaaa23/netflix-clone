import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import instance from "../axios";

export default function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [trailer, setTrailer] = useState(null);
  const [cast, setCast] = useState([]);

  useEffect(() => {
    let cancelled = false;
    async function fetchMovieDetails() {
      try {
        const [detailsRes, videosRes, creditsRes] = await Promise.all([
          instance.get(`/movie/${id}?language=en-US`),
          instance.get(`/movie/${id}/videos?language=en-US`),
          instance.get(`/movie/${id}/credits?language=en-US`),
        ]);
        if (cancelled) return;

        setMovie(detailsRes.data);

        const trailerVideo =
          videosRes.data.results.find(
            (v) => v.type === "Trailer" && v.site === "YouTube"
          ) || videosRes.data.results.find((v) => v.site === "YouTube");
        setTrailer(trailerVideo || null);

        setCast((creditsRes.data.cast || []).slice(0, 6));
      } catch (err) {
        console.error("Failed to fetch movie details", err);
      }
    }

    fetchMovieDetails();
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (!movie) return <div className="text-white p-4 pt-24">Loading...</div>;

  return (
    <div className="bg-black min-h-screen text-white px-[5%] py-[2%] font-[Poppins] pt-24">
      {/* Main content row */}
      <div className="flex flex-col lg:flex-row gap-6 mb-10">
        {/* Poster + Back Button */}
        <div className="flex-shrink-0 w-full lg:w-[300px] flex flex-col items-start">
          <img
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
            className="w-full rounded-lg object-cover"
          />
          <div className="mt-4 flex flex-col gap-2 w-full">
            <button
              onClick={() => navigate(-1)}
              className="bg-gray-700 text-white px-4 py-2 rounded hover:bg-gray-600 transition cursor-pointer"
            >
              &larr; Back
            </button>
            <span className="text-yellow-400 font-semibold">
              &#9733; {movie.vote_average?.toFixed(1)} / 10
            </span>
            {movie.release_date && (
              <span className="text-sm text-gray-400">
                Released: {new Date(movie.release_date).toLocaleDateString()}
              </span>
            )}
            {movie.runtime ? (
              <span className="text-sm text-gray-400">
                Runtime: {movie.runtime} min
              </span>
            ) : null}
          </div>
        </div>

        {/* Right side: Title, Video, Description */}
        <div className="flex-1">
          <h1 className="text-3xl font-bold mb-2">{movie.title}</h1>
          {movie.tagline && (
            <p className="italic text-gray-400 mb-2">{movie.tagline}</p>
          )}
          {movie.genres?.length > 0 && (
            <p className="text-sm text-gray-400 mb-4">
              {movie.genres.map((g) => g.name).join(" · ")}
            </p>
          )}

          {trailer ? (
            <iframe
              title="Trailer"
              width="100%"
              height="400"
              src={`https://www.youtube.com/embed/${trailer.key}`}
              frameBorder="0"
              allowFullScreen
              className="rounded-lg mb-4"
            ></iframe>
          ) : (
            <p className="mb-4 text-gray-400">No trailer available.</p>
          )}

          <p className="text-base">{movie.overview}</p>
        </div>
      </div>

      {cast.length > 0 && (
        <div>
          <h2 className="text-2xl font-semibold mb-4">Cast</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {cast.map((actor) => (
              <div key={actor.id} className="text-center">
                <img
                  src={
                    actor.profile_path
                      ? `https://image.tmdb.org/t/p/w185${actor.profile_path}`
                      : "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 185 250'><rect width='100%' height='100%' fill='%23222'/><text x='50%' y='50%' fill='%23888' font-family='sans-serif' font-size='14' text-anchor='middle'>No Photo</text></svg>"
                  }
                  alt={actor.name}
                  className="rounded-lg mb-2 w-full h-[250px] object-cover"
                />
                <p className="text-sm font-medium">{actor.name}</p>
                <p className="text-xs text-gray-400">{actor.character}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
