import React, { useState } from 'react'
import imgBg from "../../assets/images/backgroundImage.png"
import avatar from "../../assets/images/avatar1.png"
<<<<<<< HEAD
import { FaCommentDots, FaImage, FaBell, FaUsers, FaHeart, FaGoogle, FaFacebookF, FaLock } from 'react-icons/fa';
=======
import { FaCommentDots, FaImage, FaBell, FaUsers, FaHeart, FaGoogle, FaFacebookF, FaLock, FaEye, FaEyeSlash } from 'react-icons/fa';
>>>>>>> 9790494 (improvments commit)
import { AiFillStar } from 'react-icons/ai';
import { Link, useNavigate } from 'react-router-dom';
import { MdOutlineEmail } from 'react-icons/md';
import { TiArrowRightThick } from 'react-icons/ti';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import axios from "axios";
import { BeatLoader } from 'react-spinners';
import toast from 'react-hot-toast';

const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Enter a valid email"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, {
      message: "Password must have uppercase, lowercase, number & special character (#?!@$%^&*-)",
    }),
  rePassword: z.string(),
  dateOfBirth: z.string().min(1, "Date of birth is required"),
  gender: z.string().min(1, "Please select a gender")
}).refine((data) => data.password === data.rePassword, {
  message: "Passwords don't match",
  path: ["rePassword"],
});

export default function Register() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
<<<<<<< HEAD
=======
  const [showPassword, setShowPassword] = useState(false);
  const [showRePassword, setShowRePassword] = useState(false);
>>>>>>> 9790494 (improvments commit)

  const {
    handleSubmit,
    register,
    setError,
    formState: { errors, isValid }
  } = useForm({
    resolver: zodResolver(registerSchema),
    mode: "onChange",
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      dateOfBirth: "",
      gender: ""
    }
  });

  async function sendDataRegister(values) {
    try {
      setIsLoading(true);
      const response = await axios.post(
        "https://route-posts.routemisr.com/users/signup",
        values
      );
      console.log("✅ Registration Successful:", response.data);
      toast.success("Account created successfully! Redirecting to login...");
      setTimeout(() => navigate("/login"), 2000);
    } catch (error) {
      const message = error.response?.data?.message?.toLowerCase() || "";
      console.log("API Error Message:", message); // 👈 helps debug exact message
      if (
        message.includes("exist") ||
        message.includes("already") ||
        message.includes("duplicate") ||
        message.includes("registered")
      ) {
        toast.error("This email is already registered");
      } else {
        toast.error(error.response?.data?.message || "Registration failed. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-screen gap-0 font-sans">
        <div className="w-full relative">
          <img src={imgBg} alt="imgBg" className='absolute inset-0 w-full h-full object-cover'/>
          <div className="absolute inset-0 bg-[#1E54DC]/85 z-10"></div>
          <div className="relative z-20 h-full p-6 sm:p-8 md:p-10 lg:p-12 flex flex-col justify-between">
            <div>
              <div className="flex justify-start items-center mb-6 sm:mb-8">
                <div className="h-10 w-10 sm:h-12 sm:w-12 border border-white/30 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center shadow-lg">
                  <span className='text-white font-bold text-xl sm:text-2xl'>s</span>
                </div>
                <p className="text-xl sm:text-2xl ms-3 text-white font-bold tracking-tight">SocialHub</p>
              </div>
              <h1 className='font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white leading-tight'>Conncet width</h1>
              <h1 className='font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-cyan-400 leading-tight mb-3 sm:mb-4'>amazing people</h1>
              <p className='text-white/90 text-base sm:text-lg md:text-xl font-light'>Join millions of users sharing moments, ideas, and building meaningful connections every day</p>
            </div>
            <div className='w-full max-w-2xl'>
              <div className='grid grid-cols-2 gap-3 sm:gap-4 md:gap-5 mb-6 sm:mb-8 md:mb-10'>
                {[
                  { icon: <FaCommentDots />, title: "Real-time Chat", desc: "Instant messaging", color: "bg-cyan-400/20" },
                  { icon: <FaImage />, title: "Share Media", desc: "Photos & videos", color: "bg-blue-400/20" },
                  { icon: <FaBell />, title: "Smart Alerts", desc: "Stay updated", color: "bg-purple-400/20" },
                  { icon: <FaUsers />, title: "Communities", desc: "Find your tribe", color: "bg-green-400/20" },
                ].map((item, i) => (
                  <div key={i} className='bg-white/10 backdrop-blur-md border border-white/20 p-3 sm:p-4 rounded-xl sm:rounded-2xl flex items-center gap-2 sm:gap-3 md:gap-4 hover:scale-105 transition-all'>
                    <div className={`${item.color} text-white text-base sm:text-lg md:text-xl p-2 sm:p-3 rounded-lg sm:rounded-xl backdrop-blur-sm`}>
                      {item.icon}
                    </div>
                    <div>
                      <h4 className='text-white font-semibold text-xs sm:text-sm md:text-base'>{item.title}</h4>
                      <p className='text-white/60 text-[10px] sm:text-xs'>{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className='flex flex-wrap gap-6 sm:gap-8 md:gap-12 text-white mb-6 sm:mb-8 md:mb-10'>
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="text-xl sm:text-2xl opacity-80"><FaUsers /></div>
                  <div>
                    <p className="font-bold text-lg sm:text-xl leading-none">2M+</p>
                    <p className="text-white/60 text-xs sm:text-sm">Active Users</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="text-xl sm:text-2xl opacity-80"><FaHeart /></div>
                  <div>
                    <p className="font-bold text-lg sm:text-xl leading-none">10M+</p>
                    <p className="text-white/60 text-xs sm:text-sm">Posts Shared</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="text-xl sm:text-2xl opacity-80"><FaCommentDots /></div>
                  <div>
                    <p className="font-bold text-lg sm:text-xl leading-none">50M+</p>
                    <p className="text-white/60 text-xs sm:text-sm">Messages Sent</p>
                  </div>
                </div>
              </div>
              <div className='bg-white/10 backdrop-blur-xl border border-white/20 p-5 sm:p-6 md:p-8 rounded-xl sm:rounded-2xl shadow-2xl'>
                <div className='flex text-yellow-400 mb-3 sm:mb-4 text-base sm:text-lg md:text-xl'>
                  {[...Array(5)].map((_, i) => <AiFillStar key={i} />)}
                </div>
                <p className='text-white/90 text-sm sm:text-base md:text-lg leading-relaxed mb-4 sm:mb-6 italic font-light'>
                  "SocialHub has completely changed how I connect with friends and discover new communities. The experience is seamless!"
                </p>
                <div className='flex items-center gap-3 sm:gap-4'>
                  <img src={avatar} alt="User" className='w-12 h-12 sm:w-14 sm:h-14 rounded-full border-2 border-white/30 object-cover shadow-md'/>
                  <div>
                    <p className='text-white font-bold text-base sm:text-lg'>Alex Johnson</p>
                    <p className='text-white/60 text-xs sm:text-sm'>Product Designer</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="w-full bg-white flex justify-center p-6 sm:p-8 md:p-12 lg:p-16 xl:p-32 h-fit">
          <div className="border border-gray-200 rounded-xl shadow-lg w-full p-5">
            <p className='font-bold text-xl sm:text-2xl text-center'>Register</p>

            <div className='flex justify-center mb-6 sm:mb-9'>
              <span className='text-gray-600 text-center me-2'>Already have an account?</span>
              <Link to="/login">
                <span className="text-blue-400 cursor-pointer hover:underline">sign in</span>
              </Link>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-5 w-full mb-6">
              <button className="border border-gray-200 rounded-xl flex-1 registerBtn">
                <div className="flex items-center justify-center gap-1">
                  <div className="icon text-red-500"><FaGoogle /></div>
                  <span>Google</span>
                </div>
              </button>
              <button className="border border-blue-500 bg-blue-500 rounded-xl py-3 flex-1 registerBtn">
                <div className="flex items-center justify-center gap-2">
                  <div className="icon text-white"><FaFacebookF /></div>
                  <span className="text-white">Facebook</span>
                </div>
              </button>
            </div>

            <p className="relative text-center mb-6 text-gray-500 mt-6 before:absolute before:top-1/2 before:left-0 before:w-1/3 before:h-px before:bg-gray-300 after:absolute after:top-1/2 after:right-0 after:w-1/3 after:h-px after:bg-gray-300">
              or continue with email
            </p>

            <form onSubmit={handleSubmit(sendDataRegister)} className="mt-4 space-y-4">

              <div>
                <label className="block text-sm text-neutral-600 mb-1">Full Name</label>
                <div className="flex items-center border border-gray-200 rounded-2xl bg-neutral-100 px-4 py-3 focus-within:border-blue-500 transition">
                  <FaUsers className="text-neutral-400 mr-2 text-sm" />
                  <input
                    {...register("name")}
                    type="text"
                    placeholder="Enter your full name"
                    className="bg-transparent outline-none flex-1 text-sm"
                  />
                </div>
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
              </div>

              <div>
                <label className="block text-sm text-neutral-600 mb-1">Email Address</label>
                <div className="flex items-center border border-gray-200 rounded-2xl bg-neutral-100 px-4 py-3 focus-within:border-blue-500 transition">
                  <MdOutlineEmail className="text-neutral-400 mr-2 text-lg" />
                  <input
                    {...register("email")}
                    type="email"
                    placeholder="name@example.com"
                    className="bg-transparent outline-none flex-1 text-sm"
                  />
                </div>
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
              </div>

              <div>
                <label className="block text-sm text-neutral-600 mb-1">Password</label>
                <div className="flex items-center border border-gray-200 rounded-2xl bg-neutral-100 px-4 py-3 focus-within:border-blue-500 transition">
                  <FaLock className="text-neutral-400 mr-2 text-sm" />
                  <input
                    {...register("password")}
<<<<<<< HEAD
                    type="password"
                    placeholder="Create a strong password"
                    className="bg-transparent outline-none flex-1 text-sm"
                  />
=======
                    type={showPassword ? "text" : "password"}
                    placeholder="Create a strong password"
                    className="bg-transparent outline-none flex-1 text-sm"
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
                {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
              </div>

              <div>
                <label className="block text-sm text-neutral-600 mb-1">Confirm Password</label>
                <div className="flex items-center border border-gray-200 rounded-2xl bg-neutral-100 px-4 py-3 focus-within:border-blue-500 transition">
                  <FaLock className="text-neutral-400 mr-2 text-sm" />
                  <input
                    {...register("rePassword")}
<<<<<<< HEAD
                    type="password"
                    placeholder="Confirm your password"
                    className="bg-transparent outline-none flex-1 text-sm"
                  />
=======
                    type={showRePassword ? "text" : "password"}
                    placeholder="Confirm your password"
                    className="bg-transparent outline-none flex-1 text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setShowRePassword(!showRePassword)}
                    className="text-neutral-400 hover:text-neutral-600 transition ml-2 cursor-pointer"
                  >
                    {showRePassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
>>>>>>> 9790494 (improvments commit)
                </div>
                {errors.rePassword && <p className="text-red-500 text-xs mt-1">{errors.rePassword.message}</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-neutral-600 mb-1">Date Of Birth</label>
                  <div className="flex items-center border border-gray-200 rounded-2xl bg-neutral-100 px-4 py-3 focus-within:border-blue-500 transition">
                    <input
                      {...register("dateOfBirth")}
                      type="date"
                      className="bg-transparent outline-none flex-1 text-sm"
                    />
                  </div>
                  {errors.dateOfBirth && <p className="text-red-500 text-xs mt-1">{errors.dateOfBirth.message}</p>}
                </div>

                <div>
                  <label className="block text-sm text-neutral-600 mb-1">Gender</label>
                  <div className="border border-gray-200 rounded-2xl bg-neutral-100 px-4 py-3 focus-within:border-blue-500 transition">
                    <select
                      {...register("gender")}
                      className="bg-transparent outline-none w-full text-sm"
                    >
                      <option value="">Select your gender</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
<<<<<<< HEAD
                      <option value="other">Other</option>
=======

>>>>>>> 9790494 (improvments commit)
                    </select>
                  </div>
                  {errors.gender && <p className="text-red-500 text-xs mt-1">{errors.gender.message}</p>}
                </div>
              </div>

              <button
                type="submit"
                disabled={!isValid || isLoading}
                className={`w-full mt-4 py-3 rounded-2xl flex items-center justify-center gap-2 transition ${
                  isValid && !isLoading
                    ? "bg-linear-to-r from-gray-500 to-gray-600 text-white cursor-pointer hover:from-gray-600 hover:to-gray-700"
                    : "bg-gray-300 text-gray-500 cursor-not-allowed"
                }`}
              >
                {isLoading ? (
                  <BeatLoader color="#ffffff" size={10} />
                ) : (
                  <>Create Account <TiArrowRightThick /></>
                )}
              </button>

            </form>
          </div>
        </div>
      </div>
    </>
  );
}