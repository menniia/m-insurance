import React , { useEffect, useState } from "react";
import { HiOutlineUserCircle } from "react-icons/hi2";
import { useNavigate } from "react-router-dom";

const Forgot = () => {
    const navigate = useNavigate();

      const handlesVhangeRedirect = () => {
        navigate("/changepass");
      };
    return (
        <div className="relative w-full min-h-screen bg-[#f7f7f7] flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8">
  
  {/* Logo Section */}
  <div className="inline-flex items-center gap-2 mt-10">
    <div className="text-gray-400 text-lg font-medium">
      Insurance Company Logo
    </div>
  </div>

  {/* Login Form Section */}
  <div className="w-full max-w-md bg-white rounded-xl border border-gray-200  p-6 mt-6">
    <div className="text-lg font-medium text-mojoprimarydark-text text-center">
      Forgot Password
    </div>
    <p className="text-base text-mojoprimarydark-text opacity-50 text-center">
      Enter email to reset password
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

    
      {/* Login Button */}
      <button onClick={handlesVhangeRedirect} className="w-full bg-gray-200 text-gray-600 font-semibold py-3 rounded-3xl hover:bg-[#212121] text-gray-100 cursor-pointer">
        Reset Password
      </button>
    </div>
  </div>

  {/* Footer Section */}
  <div className="flex flex-col items-center mt-6 space-y-4 text-center">
  
    <p className="text-xs text-gray-400 mt-4">&copy; {new Date().getFullYear()} Mojo Payment Limited</p>
  </div>

</div>
    )}

    export default Forgot;