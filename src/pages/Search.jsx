import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import instance from "../axios";

export default function Search() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const query = (searchParams.get("q") || "").trim();
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!query) {
      setResults([]);
      return;
    }
    let cancelled = false;
    async function run() {
      try {
        setLoading(true);
        setError("");
        const res = await instance.get(
          `/search/multi?language=en-US&include_adult=false&query=${encodeURIComponent(
            query
          )}`
        );
        if (cancelled) return;
        const data = (res.data.results || []).filter(
          (r) =>
            (r.media_type === "movie" || r.media_type === "tv") &&
            r.poster_path
        );
        setResults(data);
      } catch (err) {
        console.error("Search error:", err);
        if (!cancelled) setError("Search failed. Please try again.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    run();
    return () => {
      cancelled = true;
    };
  }, [query]);

  return (
    <div className="bg-black pt-24 text-white min-h-screen font-[Poppins] px-[5%] pb-10">
      <h1 className="text-2xl md:text-3xl font-bold mb-6">
        {query ? (
          <>
            Results for{" "}
            <span className="text-red-500">&ldquo;{query}&rdquo;</span>
          </>
        ) : (
          "Search"
        )}
      </h1>

      {!query && (
        <p className="text-gray-400">
          Type a title in the search bar above to find movies and shows.
        </p>
      )}

      {loading && <p className="text-gray-400">Loading...</p>}
      {error && <p className="text-red-500">{error}</p>}

      {!loading && query && results.length === 0 && !error && (
        <p className="text-gray-400">No matches found.</p>
      )}

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 cursor-pointer">
        {results.map((item) => (
          <div
            key={`${item.media_type}-${item.id}`}
            onClick={() => navigate(`/${item.media_type}/${item.id}`)}
            className="rounded overflow-hidden hover:scale-105 transition"
          >
            <img
              src={`https://image.tmdb.org/t/p/w500${item.poster_path}`}
              alt={item.title || item.name}
              className="w-full h-auto object-cover rounded"
            />
            <p className="mt-2 text-sm truncate">
              {item.title || item.name}
              <span className="ml-2 text-xs text-gray-400">
                {item.media_type === "tv" ? "TV" : "Movie"}
              </span>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
