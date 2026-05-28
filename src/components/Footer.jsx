import React from "react";

export default function Footer() {
  return (
    <footer className="bg-black text-gray-400 px-[5%] py-10 border-t border-gray-800 font-[Poppins]">
      <div className="max-w-5xl mx-auto">
        <div className="flex gap-4 mb-6 text-xl">
          <a href="#" aria-label="Facebook" className="hover:text-white">
            f
          </a>
          <a href="#" aria-label="Instagram" className="hover:text-white">
            IG
          </a>
          <a href="#" aria-label="Twitter" className="hover:text-white">
            X
          </a>
          <a href="#" aria-label="YouTube" className="hover:text-white">
            YT
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm mb-6">
          <a href="#" className="hover:underline">Audio Description</a>
          <a href="#" className="hover:underline">Help Center</a>
          <a href="#" className="hover:underline">Gift Cards</a>
          <a href="#" className="hover:underline">Media Center</a>
          <a href="#" className="hover:underline">Investor Relations</a>
          <a href="#" className="hover:underline">Jobs</a>
          <a href="#" className="hover:underline">Terms of Use</a>
          <a href="#" className="hover:underline">Privacy</a>
          <a href="#" className="hover:underline">Legal Notices</a>
          <a href="#" className="hover:underline">Cookie Preferences</a>
          <a href="#" className="hover:underline">Corporate Information</a>
          <a href="#" className="hover:underline">Contact Us</a>
        </div>

        <p className="text-xs">
          This product uses the TMDB API but is not endorsed or certified by TMDB.
        </p>
        <p className="text-xs mt-2">&copy; {new Date().getFullYear()} Netflix Clone</p>
      </div>
    </footer>
  );
}
