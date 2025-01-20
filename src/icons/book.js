import React from "react";
import Book from "../assets/book.png"
import "../css/user.css";

export const BookOpenText = () => {
    return (
        <div className="book-open-text">
            <div className="overlap-group">
                <img className="vector" scr={Book}/>

            </div>

        </div>
    )
}