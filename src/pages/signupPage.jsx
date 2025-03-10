import React, { useEffect, useState } from "react";
import logo from "../assets/images/logo.svg";
import left from "../assets/images/portalImage.png";
import { HiOutlineUserCircle } from "react-icons/hi2";
import { MdLockOutline } from "react-icons/md";
import { PiBookOpenTextBold } from "react-icons/pi";
import { useNavigate } from "react-router-dom";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import { FiPhone } from "react-icons/fi";
import { BiPen } from "react-icons/bi";

const SignUp = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Toggle functions for password visibility
  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const toggleConfirmPasswordVisibility = () => {
    setShowConfirmPassword(!showConfirmPassword);
  };

  const handlesignUpRedirect = () => {
    navigate("/login");
  };

  const handleGetaQuoteRedirect = () => {
    navigate("/getquote");
  };
  const handleGetPolicyRedirect = () => {
    navigate("/check-policy");
  };
  return (
    <div className="relative w-full min-h-screen bg-[#f7f7f7] flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8">
      {/* Logo Section */}
      <div className="inline-flex items-center gap-2 mt-10">
        <img className="relative w-[150px] h-8" alt="Original on" src={logo} />

        <div className="gap-10 inline-flex items-center relative flex-[0_0_auto]">
          <div className="inline-flex items-center gap-2 relative flex-[0_0_auto]">
            <div className="relative w-fit mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-Medium',Helvetica] font-medium text-[#69e07a] text-lg tracking-[0.18px] leading-[16.2px] whitespace-nowrap">
              Insurance
            </div>
          </div>
        </div>
      </div>

      {/* Login Form Section */}
      <div className="w-full max-w-md bg-[#fbfdfe] rounded-xl border border-gray-200 p-6 mt-6">
        <div className="text-lg font-medium text-mojoprimarydark-text text-center">
          Create Account
        </div>
        <p className="text-base text-mojoprimarydark-text opacity-50 text-center">
          Fill the information to get started
        </p>

        <div className="flex flex-col gap-6 mt-4">
          {/* Email Input */}
          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-700">
              Email <span className="text-red-500">*</span>
            </label>
            <div className="flex items-center border border-gray-300 rounded-lg p-2 mt-1">
              <HiOutlineUserCircle className="text-gray-500 w-6 h-6" />
              <input
                type="email"
                placeholder="Email/Username/Phone number"
                className="flex-1 bg-transparent outline-none p-2"
              />
            </div>
          </div>

          {/* firstname Input */}
          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-700">
              First Name <span className="text-red-500">*</span>
            </label>
            <div className="flex items-center border border-gray-300 rounded-lg p-2 mt-1">
              <input
                type="text"
                placeholder="firstname"
                className="flex-1 bg-transparent outline-none p-2"
              />
            </div>
          </div>

          {/* Lastname Input */}
          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-700">
              Last Name <span className="text-red-500">*</span>
            </label>
            <div className="flex items-center border border-gray-300 rounded-lg p-2 mt-1">
              <input
                type="text"
                placeholder="Username"
                className="flex-1 bg-transparent outline-none p-2"
              />
            </div>
          </div>

          {/* Email Input */}
          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-700">
              Phone Number <span className="text-red-500">*</span>
            </label>
            <div className="flex items-center border border-gray-300 rounded-lg p-2 mt-1">
              <FiPhone className="text-gray-500 w-6 h-6" />
              <input
                type="tel"
                placeholder="Phone number"
                className="flex-1 bg-transparent outline-none p-2"
              />
            </div>
          </div>

          {/* Password Input */}
          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-700">
              Password <span className="text-red-500">*</span>
            </label>
            <div className="flex items-center border border-gray-300 rounded-lg p-2 mt-1">
              <MdLockOutline className="text-gray-500 w-6 h-6" />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                className="flex-1 bg-transparent outline-none p-2"
              />
              <button
                type="button"
                onClick={togglePasswordVisibility}
                className="text-gray-500 w-6 h-6 cursor-pointer focus:outline-none"
              >
                {showPassword ? <FaRegEye /> : <FaRegEyeSlash />}
              </button>
            </div>
          </div>

          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-700">
              Confirm Password <span className="text-red-500">*</span>
            </label>
            <div className="flex items-center border border-gray-300 rounded-lg p-2 mt-1">
              <MdLockOutline className="text-gray-500 w-6 h-6" />
              <input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Password"
                className="flex-1 bg-transparent outline-none p-2"
              />
              <button
                type="button"
                onClick={toggleConfirmPasswordVisibility}
                className="text-gray-500 w-6 h-6 cursor-pointer focus:outline-none"
              >
                {showConfirmPassword ? <FaRegEyeSlash /> : <FaRegEye />}
              </button>
            </div>
          </div>

          {/* Login Button */}
          <button className="w-full bg-gray-200 text-gray-100 font-semibold py-3 rounded-3xl hover:bg-[#4500ff] text-gray-100 cursor-pointer">
            Register
          </button>
        </div>
      </div>

      {/* Footer Section */}
      <div className="flex flex-col items-center mt-6 space-y-4 text-center">
        <div
          onClick={handleGetaQuoteRedirect}
          className="inline-flex items-center justify-center gap-2 px-3.5 py-2 relative flex-[0_0_auto] bg-[#fffdfa] rounded-3xl border border-solid border-gray-100 shadow-[inset_0px_0px_2px_#00000040] hover:cursor-pointer"
        >
          <p className="relative w-fit mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold text-[#4500ff] text-xs text-center tracking-[0.12px] leading-[18px] whitespace-nowrap">
            GET A QUOTE
          </p>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-white px-[90px] py-4 p-4 rounded shadow-md">
            <span
              onClick={handlesignUpRedirect}
              className="text-gray-700 font-semibold hover:cursor-pointer"
            >
              Login
            </span>
          </div>
          <div className="flex items-center gap-2 bg-white p-4 rounded shadow-md">
            <PiBookOpenTextBold className="text-gray-500 w-4 h-4" />
            <span
              onClick={handleGetPolicyRedirect}
              className="text-gray-700 font-semibold hover:cursor-pointer"
            >
              Check your policy
            </span>
          </div>
        </div>
        <p className="text-xs text-gray-400 mt-4">
          &copy; {new Date().getFullYear()} Mojo Payment Limited
        </p>
      </div>
    </div>
  );
};

export default SignUp;
