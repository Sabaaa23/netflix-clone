import React from "react";
import { useNavigate } from "react-router-dom";
import background from "../assets/background.jpg";
import Button from "../components/Button";
import Input from "../components/Input";

export default function Home() {
  const navigate = useNavigate("");

  return (
    <div className="bg-black text-white font-[Poppins] relative">
      <section
        className="relative w-full h-screen flex items-center justify-center text-center px-4"
        style={{
          backgroundImage: `url(${background})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/60 z-0"></div>

        {/* Content */}
        <div className="relative z-10 max-w-2xl text-white flex flex-col gap-4 items-center">
          <h1 className="font-extrabold text-[2.5rem] md:text-[3rem]">
            Unlimited movies, TV shows, and more
          </h1>
          <h2 className="font-normal text-[1.2rem] md:text-[1.4rem]">
            Starts at EUR 9.39. Cancel anytime.
          </h2>
          <p className="font-normal text-[1.1rem] md:text-[1.3rem]">
            Ready to watch? Enter your email to create or restart your
            membership.
          </p>
          <div className="flex flex-col md:flex-row gap-2 mt-2">
            <Input
              type="email"
              placeholder="Email Address"
              className="w-[350px] h-[56px] rounded p-1 px-2 border border-[#888482] bg-black/50 text-white"
            />
            <Button
              className="text-white bg-[#E50914] text-[20px] w-[180px] h-[56px] border border-[#E50914] rounded cursor-pointer"
              title="Get Started"
              onClick={() => navigate("/signup")}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
