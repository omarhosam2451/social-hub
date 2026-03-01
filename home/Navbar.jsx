import { useState, useRef, useEffect, useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { FaHome, FaUser, FaBell, FaCog } from "react-icons/fa";
import { HiMenu } from "react-icons/hi";
import { MdLogout } from "react-icons/md";
import route from "../src/assets/images/route.png"
import { AuthContext } from './../src/components/context/AuthContext';

export default function Navbar() {
  const { setToken } = useContext(AuthContext);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const userName = user?.name || "User";

  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function handleLogout() {
    localStorage.removeItem("token");
    setToken(null);
    navigate("/login");
  }

  const navLinkClass = ({ isActive }) =>
    `flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-all ${
      isActive
        ? "text-blue-600 bg-blue-50"
        : "text-gray-500 hover:text-blue-600 hover:bg-blue-50"
    }`;

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate("/home/feed")}>
            <img src={route} alt="Route" className="h-10 w-10 rounded-xl object-cover" />
            <span className="font-bold text-lg text-gray-800 hidden sm:block">Route Posts</span>
          </div>

          <div className="flex items-center gap-1 bg-gray-100 rounded-full px-2 py-1">
            <NavLink to="/home/feed" className={navLinkClass}>
              <FaHome className="text-base" />
              <span>Feed</span>
            </NavLink>
            <NavLink to="/home/profile" className={navLinkClass}>
              <FaUser className="text-base" />
              <span>Profile</span>
            </NavLink>
            <NavLink to="/home/notification" className={navLinkClass}>
              <FaBell className="text-base" />
              <span>Notifications</span>
            </NavLink>
          </div>

          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setDropdownOpen((prev) => !prev)}
              className="flex items-center gap-2 hover:bg-gray-100 rounded-full px-3 py-2 transition"
            >
              <div className="w-9 h-9 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold text-sm">
                {userName.charAt(0).toUpperCase()}
              </div>
              <span className="text-sm font-semibold text-gray-700 hidden sm:block">
                {userName}
              </span>
              <HiMenu className="text-gray-500 text-xl" />
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-2xl shadow-xl py-2 z-50">
                <button
                  onClick={() => { navigate("/home/profile"); setDropdownOpen(false); }}
                  className="flex items-center gap-3 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition"
                >
                  <FaUser className="text-gray-400" />
                  Profile
                </button>
                <button
                  onClick={() => setDropdownOpen(false)}
                  className="flex items-center gap-3 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition"
                >
                  <FaCog className="text-gray-400" />
                  Settings
                </button>
                <hr className="my-1 border-gray-100" />
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-3 w-full px-4 py-2 text-sm text-red-500 hover:bg-red-50 transition"
                >
                  <MdLogout className="text-red-400" />
                  Logout
                </button>
              </div>
            )}
          </div>

        </div>
      </div>
    </nav>
  );
}