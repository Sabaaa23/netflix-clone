import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";
import background from "../assets/background.jpg";
import Button from "../components/Button";
import Input from "../components/Input";
import axios from "../axios";
import { UserContext } from "../UserContext";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useContext(UserContext); // ✅ get login from context
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      setError("Email address or password is incorrect!");
      return;
    }

    try {
      const res = await axios.get("/authentication/guest_session/new");

      if (res.status === 200 && res.data.guest_session_id) {
        login(email, res.data.guest_session_id); // ✅ set user context + localStorage
        navigate("/mainPage");
      } else {
        setError("Login failed. Try again.");
      }
    } catch (err) {
      console.error("Login error:", err);
      setError("Something went wrong. Please try again.");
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
          <h2 className="text-3xl font-bold mb-6 text-left">Sign In</h2>
          <form onSubmit={handleLogin}>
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
            <Button
              type="submit"
              className="w-full bg-red-700 hover:bg-[#E50914] transition p-3 rounded font-semibold cursor-pointer"
              title="Sign In"
            />

            {error && <p className="text-red-500 mt-3">{error}</p>}

            <div className="text-center text-gray-400 my-4">OR</div>

            <Button
              type="button"
              className="w-full bg-[#2C2A2A] hover:bg-[#4b4a4a] transition p-3 rounded font-semibold cursor-pointer"
              title="Use a Sign-In Code"
            />

            <div className="items-center mt-4 text-lg">
              <a href="#" className="text-white underline hover:text-[#888482]">
                Forgot password?
              </a>
            </div>

            <div className="mt-6 text-sm flex flex-col">
              <label className="flex items-center">
                <Input type="checkbox" className="mr-2" />
                Remember me
              </label>
              <p className="text-left mt-2">
                New to Netflix?{" "}
                <a
                  href="#"
                  className="font-semibold hover:underline"
                  onClick={() => navigate("/signup")}
                >
                  Sign up now.
                </a>
              </p>
            </div>

            <p className="mt-4 text-sm text-[#888482] text-left">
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
