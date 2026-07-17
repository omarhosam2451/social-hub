<<<<<<< HEAD
import React, { useContext } from "react";
=======

import React, { useContext, useState } from "react";
>>>>>>> 9790494 (improvments commit)
import imgBg from "../../assets/images/backgroundImage.png";
import avatar from "../../assets/images/avatar1.png";
import {
  FaCommentDots,
  FaImage,
  FaBell,
  FaUsers,
  FaHeart,
  FaGoogle,
  FaFacebookF,
  FaLock,
<<<<<<< HEAD
=======
  FaEye,
  FaEyeSlash,
>>>>>>> 9790494 (improvments commit)
} from "react-icons/fa";
import { AiFillStar } from "react-icons/ai";
import { Link, useNavigate } from "react-router-dom";
import { MdOutlineEmail } from "react-icons/md";
import { TiArrowRightThick } from "react-icons/ti";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { BeatLoader } from "react-spinners";
import { AuthContext } from "../context/AuthContext";
import toast from "react-hot-toast";

const loginSchema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, {
      message: "Password must have uppercase, lowercase, number & special character",
    }),
});

export default function Login() {
  const { setToken } = useContext(AuthContext);
  const navigate = useNavigate();
<<<<<<< HEAD
=======
  const [showPassword, setShowPassword] = useState(false);
  const [apiError, setApiError] = useState("");
>>>>>>> 9790494 (improvments commit)

  const {
    handleSubmit,
    register,
    setError,
    formState: { errors, isValid, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
    mode: "onChange",
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function sendDataToLogin(loginData) {
<<<<<<< HEAD
=======
    setApiError("");
>>>>>>> 9790494 (improvments commit)
    try {
      const response = await axios.post(
        "https://route-posts.routemisr.com/users/signin",
        loginData
      );
      const token = response?.data?.data?.token;
      localStorage.setItem("token", token);
      setToken(token); 
      toast.success("Login Successful! Welcome back.");
      navigate("/home");
    } catch (error) {
      const message = error.response?.data?.message?.toLowerCase() || "";
      if (
        message.includes("incorrect") ||
        message.includes("not found") ||
        message.includes("invalid")
      ) {
<<<<<<< HEAD
        toast.error("Invalid email or password");
      } else {
        toast.error(error.response?.data?.message || "Something went wrong. Please try again.");
=======
        setApiError("Invalid email or password");
        toast.error("Invalid email or password");
      } else {
        const errorMsg = error.response?.data?.message || "Something went wrong. Please try again.";
        setApiError(errorMsg);
        toast.error(errorMsg);
>>>>>>> 9790494 (improvments commit)
      }
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 min-h-screen gap-0 font-sans">
      {/* Left Panel */}
      <div className="w-full relative min-h-screen">
        <img
          src={imgBg}
          alt="imgBg"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#1E54DC]/85 z-10" />

        <div className="relative z-20 h-full p-6 sm:p-8 md:p-10 lg:p-12 flex flex-col justify-between">
          <div>
            <div className="flex justify-start items-center mb-6 sm:mb-8">
              <div className="h-10 w-10 sm:h-12 sm:w-12 border border-white/30 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-xl sm:text-2xl">s</span>
              </div>
              <p className="text-xl sm:text-2xl ms-3 text-white font-bold tracking-tight">
                SocialHub
              </p>
            </div>

            <h1 className="font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white leading-tight">
              Welcome Back
            </h1>
            <h1 className="font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-cyan-400 leading-tight mb-3 sm:mb-4">
              to SocialHub App
            </h1>
            <p className="text-white/90 text-base sm:text-lg md:text-xl font-light">
              Sign in to connect with people all over the world
            </p>
          </div>

          <div className="w-full max-w-2xl">
            <div className="grid grid-cols-2 gap-3 sm:gap-4 md:gap-5 mb-6 sm:mb-8 md:mb-10">
              {[
                { icon: <FaCommentDots />, title: "Real-time Chat", desc: "Instant messaging", color: "bg-cyan-400/20" },
                { icon: <FaImage />, title: "Share Media", desc: "Photos & videos", color: "bg-blue-400/20" },
                { icon: <FaBell />, title: "Smart Alerts", desc: "Stay updated", color: "bg-purple-400/20" },
                { icon: <FaUsers />, title: "Communities", desc: "Find your tribe", color: "bg-green-400/20" },
              ].map((item, i) => (
                <div
                  key={i}
                  className="bg-white/10 backdrop-blur-md border border-white/20 p-3 sm:p-4 rounded-xl sm:rounded-2xl flex items-center gap-2 sm:gap-3 md:gap-4 hover:scale-105 transition-all"
                >
                  <div className={`${item.color} text-white text-base sm:text-lg md:text-xl p-2 sm:p-3 rounded-lg sm:rounded-xl backdrop-blur-sm`}>
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-white font-semibold text-xs sm:text-sm md:text-base">{item.title}</h4>
                    <p className="text-white/60 text-[10px] sm:text-xs">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-6 sm:gap-8 md:gap-12 text-white mb-6 sm:mb-8 md:mb-10">
              {[
                { icon: <FaUsers />, stat: "2M+", label: "Active Users" },
                { icon: <FaHeart />, stat: "10M+", label: "Posts Shared" },
                { icon: <FaCommentDots />, stat: "50M+", label: "Messages Sent" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 sm:gap-3">
                  <div className="text-xl sm:text-2xl opacity-80">{item.icon}</div>
                  <div>
                    <p className="font-bold text-lg sm:text-xl leading-none">{item.stat}</p>
                    <p className="text-white/60 text-xs sm:text-sm">{item.label}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-5 sm:p-6 md:p-8 rounded-xl sm:rounded-2xl shadow-2xl">
              <div className="flex text-yellow-400 mb-3 sm:mb-4 text-base sm:text-lg md:text-xl">
                {[...Array(5)].map((_, i) => <AiFillStar key={i} />)}
              </div>
              <p className="text-white/90 text-sm sm:text-base md:text-lg leading-relaxed mb-4 sm:mb-6 italic font-light">
                "SocialHub has completely changed how I connect with friends
                and discover new communities. The experience is seamless!"
              </p>
              <div className="flex items-center gap-3 sm:gap-4">
                <img
                  src={avatar}
                  alt="Alex Johnson"
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border-2 border-white/30 object-cover shadow-md"
                />
                <div>
                  <p className="text-white font-bold text-base sm:text-lg">Alex Johnson</p>
                  <p className="text-white/60 text-xs sm:text-sm">Product Designer</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel */}
      <div className="w-full bg-white flex justify-center items-center p-6 sm:p-8 md:p-12 lg:p-16 xl:p-32">
        <div className="border border-gray-200 rounded-xl shadow-lg w-full p-5">
          <p className="font-bold text-xl sm:text-2xl text-center mb-2">Login</p>

          <div className="flex justify-center mb-6 sm:mb-9">
            <span className="text-gray-600 text-center me-2">
              Don't have an account?
            </span>
            <Link to="/register">
              <span className="text-blue-400 cursor-pointer hover:underline">
                Sign up
              </span>
            </Link>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-5 w-full mb-6">
            <button
              type="button"
              className="border border-gray-200 rounded-xl flex-1 py-3 hover:bg-gray-50 transition"
            >
              <div className="flex items-center justify-center gap-2">
                <FaGoogle className="text-red-500" />
                <span>Google</span>
              </div>
            </button>
            <button
              type="button"
              className="border border-blue-500 bg-blue-500 rounded-xl py-3 flex-1 hover:bg-blue-600 transition"
            >
              <div className="flex items-center justify-center gap-2">
                <FaFacebookF className="text-white" />
                <span className="text-white">Facebook</span>
              </div>
            </button>
          </div>

          <p className="relative text-center mb-6 text-gray-500 mt-6 before:absolute before:top-1/2 before:left-0 before:w-1/3 before:h-px before:bg-gray-300 after:absolute after:top-1/2 after:right-0 after:w-1/3 after:h-px after:bg-gray-300">
            or continue with email
          </p>

          <form onSubmit={handleSubmit(sendDataToLogin)}>
<<<<<<< HEAD
=======
            {apiError && (
              <div className="mb-4 px-4 py-3 rounded-xl bg-red-100 border border-red-400 text-red-700 text-sm font-medium text-center">
                {apiError}
              </div>
            )}
>>>>>>> 9790494 (improvments commit)
            <label htmlFor="email" className="block text-neutral-600 text-sm mb-1">
              Email Address
            </label>
            <div className="flex items-center border border-gray-200 rounded-2xl bg-neutral-100 mt-3 px-4 py-3 focus-within:border-blue-500 transition">
              <MdOutlineEmail className="text-neutral-400 text-lg mr-2" />
              <input
                {...register("email")}
                id="email"
                type="email"
                className="bg-transparent outline-none flex-1 text-sm"
                placeholder="name@example.com"
              />
            </div>
            {errors.email && (
              <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>
            )}

            <label htmlFor="password" className="block text-neutral-600 mt-4 text-sm mb-1">
              Password
            </label>
            <div className="flex items-center border border-gray-200 rounded-2xl bg-neutral-100 mt-3 px-4 py-3 focus-within:border-blue-500 transition">
              <FaLock className="text-neutral-400 text-lg mr-2" />
              <input
                {...register("password")}
                id="password"
<<<<<<< HEAD
                type="password"
                className="bg-transparent outline-none flex-1 text-sm"
                placeholder="Enter your password"
              />
=======
                type={showPassword ? "text" : "password"}
                className="bg-transparent outline-none flex-1 text-sm"
                placeholder="Enter your password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-neutral-400 hover:text-neutral-600 transition ml-2 cursor-pointer"
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
>>>>>>> 9790494 (improvments commit)
            </div>
            {errors.password && (
              <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>
            )}

            <button
              type="submit"
              disabled={!isValid || isSubmitting}
              className={`mt-6 w-full flex justify-center items-center gap-2 rounded-2xl py-3 text-white transition ${
                isValid && !isSubmitting
                  ? "bg-blue-600 hover:bg-blue-700 cursor-pointer"
                  : "bg-blue-300 cursor-not-allowed"
              }`}
            >
              {isSubmitting ? (
                <BeatLoader color="#ffffff" size={8} />
              ) : (
                <>
                  Sign in <TiArrowRightThick />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}