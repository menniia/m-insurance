import React from "react";
import User from "../assets/user.png";
import "../css/user.css";

export const UserCircle = () =>{
    return (
        <div className="user-circle">
            <img className="vector" alt="user" src={User}/>

        </div>
    )
}