import PropTypes from "prop-types";
import React from "react";
import "../css/smallbutton.css";

export const SmallButton = ({
    showLayers = false,
    text = "Get Started",
    className,
    divClassName,
}) =>{
    return (
        <button className={`small-button ${className}`}>
            <div className={`get-started ${divClassName}`}>{text}</div>
        </button>
    )
};
 SmallButton.propTypes = {
    showLayers: PropTypes.bool,
    text: PropTypes.string,
 };
