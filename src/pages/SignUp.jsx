import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";
import background from "../assets/background.jpg";
import Button from "../components/Button";
import Input from "../components/Input";
import axios from "../axios";
import { UserContext } from "../UserContext";

export default function SignUp() {
  const navigate = useNavigate();
  const { login } = useContext(UserContext);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [retypePassword, setRetypePassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignUp = async (e) => {
    e.preventDefault();
    setError("");

    if (!username || !email || !password || !retypePassword) {
      setError("Please fill in all fields.");
      return;
    }
    if (password.length < 4) {
      setError("Password must be at least 4 characters.");
      return;
    }
    if (password !== retypePassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);
      const res = await axios.get("/authentication/guest_session/new");
      if (res.status === 200 && res.data.guest_session_id) {
        login(email, res.data.guest_session_id);
        navigate("/mainPage");
      } else {
        setError("Could not create account. Please try again.");
      }
    } catch (err) {
      console.error("SignUp error:", err);
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-black text-white font-[Poppins] relative">
      {/* Navbar */}
      <nav className="absolute top-0 w-full flex justify-between py-[1%] px-[10%] z-10">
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
      </nav>

      {/* Hero Section on Background Image */}
      <section
        className="relative w-full h-screen flex items-center justify-center text-center px-4"
        style={{
          backgroundImage: `url(${background})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="bg-[#0A0000]/85 p-8 rounded-md w-full max-w-md text-white">
          <h2 className="text-3xl font-bold mb-6 text-left">Sign Up</h2>
          <form onSubmit={handleSignUp}>
            <Input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full p-3 mb-4 bg-transparent rounded text-white placeholder-gray-300 border border-[#888482] focus:outline-none"
            />
            <Input
              type="email"
              placeholder="Email or mobile number"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 mb-4 bg-transparent rounded text-white placeholder-gray-300 border border-[#888482] focus:outline-none"
            />
            <Input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 mb-4 bg-transparent rounded text-white placeholder-gray-300 border border-[#888482] focus:outline-none"
            />
            <Input
              type="password"
              placeholder="Retype Password"
              value={retypePassword}
              onChange={(e) => setRetypePassword(e.target.value)}
              className="w-full p-3 mb-4 bg-transparent rounded text-white placeholder-gray-300 border border-[#888482] focus:outline-none"
            />
            <Button
              type="submit"
              className="w-full bg-red-700 hover:bg-[#E50914] transition p-3 rounded font-semibold cursor-pointer disabled:opacity-60"
              title={loading ? "Creating account..." : "Sign Up"}
            />

            {error && <p className="text-red-500 mt-3 text-left">{error}</p>}

            <div className="mt-6 text-sm flex flex-col">
              <label className="flex items-center">
                <Input type="checkbox" className="mr-2" />
                Remember me
              </label>
              <p className="text-left mt-2">
                Already registered?{" "}
                <a
                  href="#"
                  className="font-semibold hover:underline"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate("/login");
                  }}
                >
                  Login now.
                </a>
              </p>
            </div>

            <p className="mt-4 text-sm flex flex-col text-[#888482] text-left">
              This page is protected by Google reCAPTCHA to ensure you're not a
              bot.{" "}
              <a href="#" className="text-blue-400 underline">
                Learn more.
              </a>
            </p>
          </form>
        </div>
      </section>
    </div>
  );
}
