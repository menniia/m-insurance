import React , { useEffect, useState } from "react";
import { MdLockOutline } from "react-icons/md";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";

const ChangePass = () => {
    const [showPassword, setShowPassword] = useState(false);
   const [showConfirmPassword, setShowConfirmPassword] = useState(false);

   // Toggle functions for password visibility
  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const toggleConfirmPasswordVisibility = () => {
    setShowConfirmPassword(!showConfirmPassword);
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
              Reset Password
            </div>
            <p className="text-base text-mojoprimarydark-text opacity-50 text-center">
              Enter and Confirm your Password
            </p>
        
            <div className="flex flex-col gap-6 mt-4">
            <div className="flex flex-col">
                <label className="text-sm font-medium text-gray-700">
                  New Password <span className="text-red-500">*</span>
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
                {showPassword ? <FaRegEyeSlash /> : <FaRegEye />}
              </button>
                </div>
              </div>
        
              {/* Password Input */}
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
              <button className="w-full bg-gray-200 text-gray-600 font-semibold py-3 rounded-3xl hover:bg-[#212121] text-gray-100 cursor-pointer">
                Change Password
              </button>
            </div>
          </div>
        
          {/* Footer Section */}
          <div className="flex flex-col items-center mt-6 space-y-4 text-center">
         
            <p className="text-xs text-gray-400 mt-4">&copy; {new Date().getFullYear()} Mojo Payment Limited</p>
          </div>
        
        </div>
        
    )}

    export default ChangePass;