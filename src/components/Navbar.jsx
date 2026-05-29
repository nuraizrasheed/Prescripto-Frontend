import React, { useState } from "react";
import { assets } from "../assets/assets";
import { NavLink, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import SymptomChecker from "../pages/SymptomChecker"; // ✅ ADD THIS

const Navbar = () => {
  const navigate = useNavigate();
  const [showMenu, setShowMenu] = useState(false);
  const { token, setToken, userData } = useContext(AppContext);

  // ✅ AI MODAL STATE
  const [showAI, setShowAI] = useState(false);

  const logout = () => {
    setToken(false);
    localStorage.removeItem("token");
  };

  return (
    <>
      <div className="flex items-center justify-between text-base py-4 mb-5 border-b border-b-gray-400">

        {/* LOGO */}
        <img
          onClick={() => navigate("/")}
          className="w-44 cursor-pointer"
          src={assets.logo}
          alt=""
        />

        {/* NAV LINKS */}
        <ul className="hidden md:flex items-start gap-5 font-medium">
          <NavLink to="/">
            <li className="py-1">HOME</li>
          </NavLink>
          <NavLink to="/doctors">
            <li className="py-1">ALL DOCTORS</li>
          </NavLink>
          <NavLink to="/about">
            <li className="py-1">ABOUT</li>
          </NavLink>
          <NavLink to="/contact">
            <li className="py-1">CONTACT</li>
          </NavLink>
        </ul>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-4">

          {/* ✅ AI BUTTON (NEW) */}
          <button
            onClick={() => setShowAI(true)}
            className="hidden md:block px-4 py-2 rounded-xl bg-linear-to-r from-blue-600 to-indigo-600 text-white text-sm font-semibold shadow hover:scale-105 transition"
          >
            🧠 AI Assistant
          </button>

          {/* USER */}
          {token && userData ? (
            <div className="flex items-center gap-2 cursor-pointer group relative">
              <img className="w-12 rounded-full" src={userData.image} alt="" />
              <img className="w-2.5" src={assets.dropdown_icon} alt="" />

              <div className="absolute top-0 right-0 pt-14 text-base font-medium text-gray-600 z-20 hidden group-hover:block">
                <div className="mt-3.5 min-w-48 bg-stone-100 rounded flex flex-col gap-4 p-4">
                  <p onClick={() => navigate("/my-profile")}>My Profile</p>
                  <p onClick={() => navigate("/my-appointments")}>My Appointments</p>
                  <p onClick={logout}>Logout</p>
                </div>
              </div>
            </div>
          ) : (
            <button
              onClick={() => navigate("/login")}
              className="bg-primary text-white px-8 py-3 rounded-full cursor-pointer font-light hidden md:block"
            >
              Create Account
            </button>
          )}

          {/* MOBILE MENU ICON */}
          <img
            onClick={() => setShowMenu(true)}
            className="w-6 md:hidden"
            src={assets.menu_icon}
          />

          {/* MOBILE MENU */}
          <div className={`${showMenu ? "fixed w-full" : "h-0 w-0"} md:hidden right-0 top-0 bottom-0 z-20 overflow-hidden bg-white transition-all`}>
            <div className="flex items-center justify-between px-5 py-6">
              <img className="w-36" src={assets.logo} alt="" />
              <img
                className="w-7"
                onClick={() => setShowMenu(false)}
                src={assets.cross_icon}
              />
            </div>

            <ul className="flex flex-col items-center gap-2 mt-5 px-5 text-lg font-medium">
              <NavLink onClick={() => setShowMenu(false)} to="/">
                <p className="px-4 py-2">HOME</p>
              </NavLink>
              <NavLink onClick={() => setShowMenu(false)} to="/doctors">
                <p className="px-4 py-2">ALL DOCTORS</p>
              </NavLink>
              <NavLink onClick={() => setShowMenu(false)} to="/about">
                <p className="px-4 py-2">ABOUT</p>
              </NavLink>
              <NavLink onClick={() => setShowMenu(false)} to="/contact">
                <p className="px-4 py-2">CONTACT</p>
              </NavLink>
            </ul>
          </div>
        </div>
      </div>

      {/* ================= AI MODAL ================= */}
      {showAI && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">

          <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden">

            {/* HEADER */}
            <div className="flex items-center justify-between px-5 py-4 border-b">
              <h2 className="text-lg font-bold text-gray-800">
                🧠 AI Symptom Checker
              </h2>

              <button
                onClick={() => setShowAI(false)}
                className="text-gray-500 hover:text-black text-xl"
              >
                ✕
              </button>
            </div>

            {/* BODY */}
            <div className="p-5">
              <SymptomChecker />
            </div>

          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;