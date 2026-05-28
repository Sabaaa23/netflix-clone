import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import instance from "../axios";

export default function TVShowDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [show, setShow] = useState(null);
  const [trailer, setTrailer] = useState(null);
  const [cast, setCast] = useState([]);

  useEffect(() => {
    let cancelled = false;
    async function fetchTVDetails() {
      try {
        const [detailsRes, videosRes, creditsRes] = await Promise.all([
          instance.get(`/tv/${id}?language=en-US`),
          instance.get(`/tv/${id}/videos?language=en-US`),
          instance.get(`/tv/${id}/credits?language=en-US`),
        ]);
        if (cancelled) return;

        setShow(detailsRes.data);

        const trailerVideo =
          videosRes.data.results.find(
            (v) => v.type === "Trailer" && v.site === "YouTube"
          ) || videosRes.data.results.find((v) => v.site === "YouTube");
        setTrailer(trailerVideo || null);
        setCast((creditsRes.data.cast || []).slice(0, 6));
      } catch (error) {
        console.error("Failed to fetch TV show details", error);
      }
    }

    fetchTVDetails();
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (!show) return <div className="text-white p-4 pt-24">Loading...</div>;

  return (
    <div className="bg-black min-h-screen text-white px-[5%] py-[2%] font-[Poppins] pt-24">
      <div className="flex flex-col lg:flex-row gap-6 mb-10">
        {/* Left: Poster + Rating + Back Button */}
        <div className="flex-shrink-0 w-full lg:w-[300px] flex flex-col items-start">
          <img
            src={`https://image.tmdb.org/t/p/w500${show.poster_path}`}
            alt={show.name}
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
              &#9733; {show.vote_average?.toFixed(1)} / 10
            </span>
            {show.first_air_date && (
              <span className="text-sm text-gray-400">
                First aired:{" "}
                {new Date(show.first_air_date).toLocaleDateString()}
              </span>
            )}
            {show.number_of_seasons != null && (
              <span className="text-sm text-gray-400">
                {show.number_of_seasons} season
                {show.number_of_seasons === 1 ? "" : "s"} &middot;{" "}
                {show.number_of_episodes} episodes
              </span>
            )}
          </div>
        </div>

        {/* Right: Title, Trailer, Overview */}
        <div className="flex-1">
          <h1 className="text-3xl font-bold mb-2">{show.name}</h1>
          {show.genres?.length > 0 && (
            <p className="text-sm text-gray-400 mb-4">
              {show.genres.map((g) => g.name).join(" · ")}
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

          <p className="text-base">{show.overview}</p>
        </div>
      </div>

      {/* Cast Section */}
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
