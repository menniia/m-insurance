import React from "react";
import Phones from "../assets/phone.png"
import "../css/user.css";

export const Phone = () =>{
    return (
        <div className="phone">
            <img className="vector" alt="user" src={Phones}/>

        </div>
    )
}