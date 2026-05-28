import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import instance from "../axios";
import Row from "./Row";

const TABS = [
  { key: "movie", label: "Popular Movies", endpoint: "/movie/popular" },
  { key: "tv", label: "Popular TV", endpoint: "/tv/popular" },
  { key: "now", label: "Now Playing", endpoint: "/movie/now_playing" },
  { key: "upcoming", label: "Upcoming", endpoint: "/movie/upcoming" },
];

export default function Popular() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("movie");
  const [items, setItems] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const totalPages = 50;
  const pageWindowSize = 10;

  useEffect(() => {
    let cancelled = false;
    async function fetchItems() {
      const tab = TABS.find((t) => t.key === activeTab) || TABS[0];
      try {
        setLoading(true);
        const response = await instance.get(
          `${tab.endpoint}?language=en-US&page=${currentPage}`
        );
        if (cancelled) return;
        setItems(response.data.results || []);
      } catch (err) {
        console.error("Failed to fetch popular content", err);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    fetchItems();
    return () => {
      cancelled = true;
    };
  }, [activeTab, currentPage]);

  const handleTab = (key) => {
    setActiveTab(key);
    setCurrentPage(1);
  };

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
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

  const detailType = activeTab === "tv" ? "tv" : "movie";

  return (
    <div className="bg-black pt-24 text-white min-h-screen font-[Poppins]">
      {/* Trending row at top */}
      <Row title="Trending This Week" fetchUrl="/trending/all/week?language=en-US" />

      <div className="px-[5%] py-[2%]">
        <h1 className="text-2xl md:text-3xl font-bold mb-4">New &amp; Popular</h1>

        <div className="flex flex-wrap gap-2 mb-6">
          {TABS.map((tab) => (
            <button
              key={tab.key}
              onClick={() => handleTab(tab.key)}
              className={`px-4 py-1.5 text-sm rounded transition cursor-pointer ${
                activeTab === tab.key
                  ? "bg-red-600"
                  : "bg-gray-700 hover:bg-gray-600"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {loading && <p className="text-gray-400 mb-4">Loading...</p>}

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 cursor-pointer">
          {items.map((item) => {
            if (!item.poster_path) return null;
            return (
              <div
                key={item.id}
                className="rounded overflow-hidden hover:scale-105 transition"
                onClick={() => navigate(`/${detailType}/${item.id}`)}
              >
                <img
                  src={`https://image.tmdb.org/t/p/w500${item.poster_path}`}
                  alt={item.title || item.name}
                  className="w-full h-auto object-cover rounded"
                />
                <p className="mt-2 text-sm truncate">
                  {item.title || item.name}
                </p>
              </div>
            );
          })}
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
            className="px-2 py-1 bg-gray-700 rounded disabled:opacity-50 cursor-pointer"
            onClick={() => handlePageChange(currentWindowEnd + 1)}
            disabled={currentWindowEnd >= totalPages}
          >
            &raquo;
          </button>
        </div>
      </div>
    </div>
  );
}
