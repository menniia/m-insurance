import React from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo-1.png";
import car from "../assets/Car.png"
import ellipse from "..//assets/Ellipse 33.png";
import text from "..//assets/activa.png";
import done from "..//assets/donewel.png";
import enterp from "..//assets/enterprise.png";
import ass from "..//assets/assurance.png";
import holland from "..//assets/holland.png";
import san from "..//assets/sanlam.png";
import star from "..//assets/star.png";
import sun from "..//assets/sunu.png";
import van from "..//assets/vangurd.png";
import blogimage from "..//assets/line-206.png";


// import {Image} from "./Image";
import { Animation } from "./animation";
import "../css/landing.css"



export const Landing = () =>{
    const navigate = useNavigate();

    const handleLoginRedirect = () => {
        navigate("/login");
    };

    const handlesignUpRedirect = () => {
        navigate("/signup");
    };
    return (
        <>
           <div className="menu-selection">
            <div className="head1">
                <img className="original-on" alt="logo" src={logo}/>
                <div className="frame">
                    <div className="head1">
                        <div className="text-wrapper">Insurance</div>
                    </div>
                </div>
            </div>
            <div className="right">
                <button onClick={handleLoginRedirect} className="secondary">
                    <span className="button">
                        Login
                    </span>
                </button>
                <button onClick={handlesignUpRedirect} className="button-tertiary">
                    <div className="get-started"> Sign Up</div>
                </button>
            </div>
        </div>
        <div className="container">
            <header className="header">
                <div className="small-button">
                    <p className="get-started"> COMPARE AND BUY AT THE BEST RATE</p>
                </div>

                <div className="header-text">
                    <div className="text-wrapper">Secure your</div>
                    {/* <Animation className="animation-instance" insurance= "MOTOR"/> */}
                    <div className="text-wrapper">insurance in minutes
                    </div>

                </div>
                <p className="p">Take Control of your Well-Being. Secure your Peace of Mind with the Right Insurance Coverage</p>
                <div className="button-container">
                    <button className="button-tertiary">
                        <div className="get-started-2">Sign Up</div>
                    </button>

                    <div className="secondary">
                        <button className="button">Get a Quote</button>
                    </div>

                </div>

            </header>
            <img className="image" alt="car" src={car}/>
            <img className="ellipse" alt="car" src={ellipse}/>

        </div>
        {/* trusted providers */}
        <div className="trusted">
            <header className="header">
                <div className="trusted-service">
                    Trusted service&nbsp;&nbsp;providers
                </div>

            </header>
             <div className="hori">
                <img className="text" alt="text" src= {text}/>

                <div className="image-wrapper">
                    <img className="image" alt="image" src={done}/>
                </div>

                <div className="image-wrapper">
                    <img className="image" alt="image" src={enterp}/>
                </div>

                <div className="image-wrapper">
                    <img className="image" alt="image" src={ass}/>
                </div>

                <div className="image-wrapper">
                    <img className="image" alt="image" src={holland}/>
                </div>

                <div className="image-wrapper">
                    <img className="image" alt="image" src={san}/>
                </div>

                <div className="image-wrapper">
                    <img className="image" alt="image" src={star}/>
                </div>

                <div className="image-wrapper">
                    <img className="image" alt="image" src={sun}/>
                </div>

                <div className="image-wrapper">
                    <img className="image" alt="image" src={van}/>
                </div>

             </div>
            
        </div>

        {/* blog */}
        <div className="blog">
            <div className="blog-title">
                <div className="header-quick-steps">Our Blog</div>

                <div className="blog-text">
                    <div className="heading-place-your">Guides and tips</div>
                </div>

            </div>

            <div className="inner">
                <div className="card">
                    <div className="photo">
                        <img className="line" alt="blog" src={blogimage}/>

                    </div>
                    <img className="img" alt="line" src={blogimage}/>

                    <div className="card-header">
                        <p className="text-wrap">
                            How Mojo Insurance Simplifies Your Insurance Payments
                        </p>

                    </div>
                </div>
                <div className="div">
                    <div className="line-wrapper">
                        <img className="line" alt="blog" src={blogimage} />
                    </div>
                    <img className="img" alt="line" src={blogimage}/>

                    <div className="card-header">
                        <p className="text-wrap">
                            A beginner's Guide to Using Mojo Insurance
                        </p>

                    </div>


                </div>

                <div className="card-2">
                    <div className="img-wrapper">
                        <img className="line" alt="blog" src={blogimage}/>

                    </div>
                    <img className="img" alt="line" src={blogimage}/>
                    <div className="card-header">
                        <p className="text-wrap">
                           Top 5 Questiond to Ask before Choosing an Insurance Plan
                        </p>

                    </div>

                    

                </div>


            </div>

        </div>

        {/* join policy */}

        <div className="join-p">
            <div className="card-2">
                <div className="overlap-group">
                    <img />

                    <div className="lower">
                        <p className="lower-wrapper"></p>

                    </div>

                </div>

            </div>
        </div>

        
        </>
     

        

    );
};