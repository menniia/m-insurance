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
import "../css/login.css";

export const Login = () => {
  const currentYear = new Date().getFullYear(); // Get the current year

  // States for password visibility
  const [showPassword, setShowPassword] = useState(false);
  const [isChecked, setIsChecked] = useState(false);

  // Toggle functions for password visibility
  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handleCheckboxChange = (event) => {
    setIsChecked(event.target.checked); // Updates the state based on the checkbox's checked value
  };


  return (
    <div className="portal">
      <div className="content">
        <div className="logo">Insurance Company Logo</div>
      </div>
      <div className="cont">
        <button className="small-button">
            <div className="get-started">GET A QUOTE  <BsTags/> </div>
        </button>
      </div>
      <div className="card">
        <h2>login</h2>
        <p>Secure your insurance in munites</p>

        <form className="form">
         

          <div className="form-group">
            <label htmlFor="name">
              Email/Username/Phone number <span>*</span>
            </label>
            <FaRegUserCircle className="icon" />
            <input
              id="name"
              type="text"
              placeholder="Email/Username/Phone number"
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

          <div className="label-text">
            <div className="checkbox">
            <input className=".base-checkbox-instance"
          type="checkbox"
          checked={isChecked} // Controlled by React state
          onChange={handleCheckboxChange}
        />
                <div className="label">
                    Remember Me
                </div>

            </div>

            <div className="text-wrapper">Forgot Password</div>


          </div>


          <button className="card-button" type="submit">
          <div className="get-started"> Login</div>  
          </button>
        </form>
      </div>
    

      <div className="links">
        <button className="side-button">
            <p className="don-t-have-an">
                <span className="text-wrapper">Don't have an account? </span>
                <span className="span">Sign up here</span>
            </p>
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
