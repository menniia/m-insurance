import propTypes from "prop-types";
import React from "react";
import CarProfile from "../assets/CarProfile.png";
import Boat from "../assets/Boat.png";
import Airplane from "../assets/Airplane.png";
import "../css/animation.css";

export const Animation = ({insurance}) => {
    return (
        <div className={`animation ${insurance}`}>
            <div className="div">
                {insurance === "TRAVEL" && <>TRAVEL</>}
                {insurance === "MARINE" && <>MARINE</>}
                {insurance === "MOTOR" && <>MOTOR</>}

            </div>
            {insurance === "MOTOR" && (
                <CarProfile className="instance-node" color="#69E07A"/>
            )}
            {insurance === "TRAVEL" && (
                <Airplane className="instance-node"/>
            )}
            {insurance === "MARINE" && (
                <Boat className="instance-node"/>
            )}

        </div>
    );
};

Animation.propTypes = {
    insurance: propTypes.oneOf(["MARINE", "TRAVEL", "MOTOR"])
};


