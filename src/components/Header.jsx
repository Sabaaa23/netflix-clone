import React, { useState, useContext, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import logo from "../assets/logo.png";
import Button from "../components/Button";
import Input from "../components/Input";
import { UserContext } from "../UserContext";

export default function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const { userSession, logout } = useContext(UserContext);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Sync search input with URL when on the search page
  useEffect(() => {
    if (location.pathname === "/search") {
      const params = new URLSearchParams(location.search);
      setSearchTerm(params.get("q") || "");
    }
  }, [location]);

  const handleSearch = (e) => {
    e.preventDefault();
    const q = searchTerm.trim();
    if (!q) return;
    navigate(`/search?q=${encodeURIComponent(q)}`);
  };

  if (!userSession) {
    return (
      <nav className="absolute top-0 w-full flex justify-between py-[1%] px-[10%] z-20 mb-10">
        <div className="w-[148px] h-full">
          <img
            src={logo}
            alt="Netflix Logo"
            width={148}
            height={40}
            className="w-full h-full cursor-pointer"
            onClick={() => navigate("/")}
          />
        </div>
        <div className="flex gap-2 items-center">
          <div className="border border-[#888482] p-2 rounded bg-black/40">
            <select className="bg-transparent border-none w-[100px] text-white">
              <option value="english" className="text-black">
                English
              </option>
              <option value="german" className="text-black">
                German
              </option>
            </select>
          </div>
          <Button
            className="bg-[#E50914] text-white py-1 px-2 rounded h-[35px] w-[70px] hover:bg-[rgb(193,17,25)] cursor-pointer"
            title="Sign In"
            onClick={() => navigate("/login")}
          />
        </div>
      </nav>
    );
  }

  return (
    <nav
      className={`fixed top-0 w-full flex justify-between items-center py-3 px-[5%] z-30 transition-colors duration-300 ${
        scrolled ? "bg-black" : "bg-gradient-to-b from-black/80 to-transparent"
      }`}
    >
      <div className="flex items-center gap-8">
        <img
          src={logo}
          alt="Netflix Logo"
          width={120}
          height={40}
          className="w-[120px] h-auto cursor-pointer"
          onClick={() => navigate("/mainPage")}
        />
        <ul className="hidden md:flex gap-6 text-sm font-medium text-white">
          <li
            className="cursor-pointer hover:text-gray-300"
            onClick={() => navigate("/mainPage")}
          >
            Home
          </li>
          <li
            className="cursor-pointer hover:text-gray-300"
            onClick={() => navigate("/TVShows")}
          >
            TV Shows
          </li>
          <li
            className="cursor-pointer hover:text-gray-300"
            onClick={() => navigate("/movies")}
          >
            Movies
          </li>
          <li
            className="cursor-pointer hover:text-gray-300"
            onClick={() => navigate("/popular")}
          >
            New & Popular
          </li>
        </ul>
      </div>

      <div className="flex gap-4 items-center relative">
        <form onSubmit={handleSearch} className="flex">
          <Input
            type="text"
            placeholder="Search titles..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-black/60 border border-[#888482] text-white text-sm px-3 py-1 rounded focus:outline-none focus:border-white"
          />
        </form>
        <div
          className="w-8 h-8 bg-red-600 text-white rounded flex items-center justify-center font-bold cursor-pointer"
          onClick={() => setIsDropdownOpen((prev) => !prev)}
        >
          {userSession?.email?.[0]?.toUpperCase()}
        </div>

        {isDropdownOpen && (
          <div className="absolute top-12 right-0 bg-black border border-[#444] text-sm rounded p-2 min-w-[200px] z-50">
            <p className="mb-2 px-2 text-white truncate">{userSession.email}</p>
            <Button
              className="text-red-500 hover:underline px-2 w-full text-left cursor-pointer"
              onClick={() => {
                setIsDropdownOpen(false);
                logout();
                navigate("/");
              }}
              title="Log out"
            />
          </div>
        )}
      </div>
    </nav>
  );
}
