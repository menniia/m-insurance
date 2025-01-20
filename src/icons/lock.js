import React from "react";
import locks from "../assets/lock.png";
import "../css/user.css";


export const Lock = () =>{
    return (
        <div className="add-on">
            <img className="vector" alt="user" src={locks}/>

        </div>
    )
}