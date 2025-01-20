import React, { useState } from "react";
import {
  FaRegUserCircle,
  FaEnvelope,
  FaPhone,
  FaLock,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa"; // Import specific icons
import { TbEdit } from "react-icons/tb";
import { RiBookReadFill } from "react-icons/ri";
import { BsTags } from "react-icons/bs";
import "../css/signup.css";

export const Signup = () => {
  const currentYear = new Date().getFullYear(); // Get the current year

  // States for password visibility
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
    <div className="portal">
      <div className="content">
        <div className="logo">Insurance Company Logo</div>
      </div>
      <div className="card">
        <h2>Create an account</h2>
        <p>Fill the information to get Started</p>

        <form className="form">
          <div className="form-group">
            <label htmlFor="email">
              Email Address <span>*</span>
            </label>
            <FaEnvelope className="icon" />
            <input
              id="email"
              type="email"
              placeholder="Email"
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="name">
              First Name <span>*</span>
            </label>
            <FaRegUserCircle className="icon" />
            <input
              id="name"
              type="text"
              placeholder="Name (s)"
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="surname">
              Last Name <span>*</span>
            </label>
            <FaRegUserCircle className="icon" />
            <input
              id="surname"
              type="text"
              placeholder="Surname"
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="phone">
              Phone Number <span>*</span>
            </label>
            <FaPhone className="icon" />
            <input
              id="phone"
              type="tel"
              placeholder="XXX XXXX XXX"
              className="form-input"
            />
          </div>

          {/* Password Field with Toggle */}
          <div className="form-group">
            <label htmlFor="password">
              Password <span>*</span>
            </label>
            <div style={{ position: "relative", width: "100%" }}>
            {/* <FaLock className="icon" /> */}
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                className="form-input"
              />
              <button
                type="button"
                onClick={togglePasswordVisibility}
                style={{
                  position: "absolute",
                  top: "50%",
                  right: "-50px",
                  transform: "translateY(-50%)",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>

          {/* Confirm Password Field with Toggle */}
          <div className="form-group">
            <label htmlFor="confirm-password">
              Confirm Password <span>*</span>
            </label>
            {/* <FaLock className="icon" /> */}
            <div style={{ position: "relative", width: "100%" }}>
              <input
                id="confirm-password"
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm Password"
                className="form-input"
              />
              <button
                type="button"
                onClick={toggleConfirmPasswordVisibility}
                style={{
                  position: "absolute",
                  top: "50%",
                  right: "-50px",
                  transform: "translateY(-50%)",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>

          <button className="card-button" type="submit">
          <div className="get-started"> Register</div>  
          </button>
        </form>
      </div>
      <div className="cont">
        <button className="small-button">
            <div className="get-started">GET A QUOTE  <BsTags/> </div>
        </button>
      </div>

      <div className="links">
        <button className="side-button">
            <div className="text-wrapper">
                Login
            </div>
        </button>

        <button className="side-button-2">
            <div className="text-wrapper-2"><RiBookReadFill />&nbsp; 
                Check your Policy
            </div>
        </button>

      </div>
    </div>
  );
};
