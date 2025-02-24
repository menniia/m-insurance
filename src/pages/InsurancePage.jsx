import { Link } from "react-router-dom";
import { Book } from "lucide-react";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { useEffect, useState } from "react";

const InsurancePage = () => {
    const [currentImage, setCurrentImage] = useState("./images/carImage.png");
    const [currentAnimation, setCurrentAnimation] = useState(
        "./images/insurance=MOTOR.jpg"
    );

    useEffect(() => {
        const animation = ["car", "travel", "marine"];
        const images = [
            "./images/carImage.png",
            "./images/travelImage.png",
            "./images/marineImage.png",
        ];

        let currentIndex = 0;

        const interval = setInterval(() => {
            currentIndex = (currentIndex + 1) % animation.length;
            setCurrentAnimation(animation[currentIndex]);
            setCurrentImage(images[currentIndex]);
        }, 2800);

        return () => clearInterval(interval);
    }, []);

    const getAnimationImage = () => {
        switch (currentAnimation) {
            case "car":
                return "./images/insurance=MOTOR.jpg";
            case "travel":
                return "./images/insurance=TRAVEL.png";
            case "marine":
                return "./images/insurance=MARINE.png";
            default:
                return "./images/insurance=MOTOR.jpg";
        }
    };

    return (
        <div className="min-h-screen bg-white">
            <Navbar />

            {/* Hero Section */}
            <div className="container mx-auto px-4 md:px-[150px] mt-8 md:mt-16">
                <div className="flex flex-col items-center text-center mb-16">
                    <Link
                        to="/compare-price"
                        className="font-semibold bg-[#FFFDFA] rounded-3xl border-solid border border-gray-100 px-4 md:px-[14px] py-[8px] hover:bg-[#F1F5F9] hover:shadow-lg transition-all mb-6 md:text-base duration-300 transform text-xs text-[#4500FF] leading-[18px]"
                    >
                        COMPARE AND BUY AT THE BEST RATES
                    </Link>

                    <div className="flex flex-col items-center mt-3">
                        {" "}
                        <h1 className="text-3xl text-[#212121] md:text-4xl font-bold mb-6 text-center max-w-3xl">
                            {" "}
                            Secure your{" "}
                            <img
                                src={getAnimationImage()}
                                alt=""
                                className="inline-block w-16 h-16 mx-2"
                            />{" "}
                            insurance in minutes
                        </h1>
                    </div>
                    <p className="mt-3 text-[16px] md:text-xl font-medium leading-[22.4px] tracking-[-0.24px] text-[#212121] text-base mb-6 max-w-2xl">
                        Take Control of Your Well-Being. Secure your Peace of
                        Mind with the Right Insurance Coverage
                    </p>
                    <div className="mt-3 flex flex-col md:flex-row gap-4 mb-8 w-full md:w-auto">
                        <Link
                            to="/signup"
                            className="px-8 py-3 bg-white border border-gray-300 font-bold text-[#212121] hover:bg-[#F1F5F9] shadow-lg transition-all duration-300 rounded-3xl"
                        >
                            Sign Up
                        </Link>
                        <Link
                            to="/getquote"
                            className="px-6 py-4 text-[18px] font-semibold leading-[27px] text-[#212121] rounded-md hover:text-[#4500FF]"
                        >
                            Get a Quote
                        </Link>
                    </div>

                    <div className="relative w-full max-w-[1069px] h-[512px] mx-auto md:h-96 rounded-lg overflow-hidden shadow-2xl">
                        <img src={currentImage} alt="Insurance" className="w-full h-full object-cover transition-opacity duration-100" />
                    </div>

                </div>

                {/* Trusted Providers - Hidden on mobile */}
                <div className="hidden md:block mb-16">
                    <h2 className="text-2xl font-semibold text-center mb-8">
                        Trusted Service Providers
                    </h2>
                    <div className="grid grid-cols-3 md:grid-cols-9 gap-8">
                        {[
                            "./images/activa.png",
                            "./images/assurance.png",
                            "./images/donewel.png",
                            "./images/enterprise.png",
                            "./images/holland.png",
                            "./images/sanlam.png",
                            "./images/star.png",
                            "./images/sunu.png",
                            "./images/vangurd.png"
                        ].map((image, i) => (
                            <div key={i} className="w-full h-auto bg-gray-100 rounded-lg overflow-hidden flex justify-center items-center">
                                <img src={image} alt={`Provider ${i + 1}`} className="max-w-full max-h-[60px] object-contain" />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Blog Section */}
                <div className="mb-16">
                    <h2 className="text-[18px] text-[#E54120] font-medium leading-[18px] text-center mb-2">
                        Our Blog
                    </h2>
                    <p className="text-[32px] leading-[28.8px] font-medium md:text-[48px] md:leading-[43.2px] text-gray-600 text-center mb-8">
                        Guide and tips
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-16">
                        {[
                            {
                                title: "How Mojo Insurance Simplifies Your Insurance Payments",
                                image: "./images/blogImage.png",
                            },
                            {
                                title: "A Beginners Guide to Using Mojo Insurance",
                                image: "./images/blogImage.png",
                            },
                            {
                                title: "Top 5 Questions to Ask Before Choosing an Insurance Plan",
                                image: "./images/blogImage.png",
                            },
                        ].map((blog, i) => (
                            <a
                                key={i}
                                href="/blog-page"
                                className="group block bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow"
                            >
                                <img
                                    src={blog.image}
                                    alt={blog.title}
                                    className="w-full h-48 object-cover"
                                />
                                <div className="p-6">
                                    <h3 className="text-lg font-semibold group-hover:text-blue-600">
                                        {blog.title}
                                    </h3>
                                </div>
                            </a>
                        ))}
                    </div>

                    {/* Action Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                        {[
                            {
                                title: "Explore a range of tools for your insurance needs",
                                buttonText: "Check your policy",
                                icon: <Book className="h-5 w-5" />,
                                image: "./images/portalImage2.png",
                                onClick: () => window.location.href = "/check-policy", // Redirect on click
                            },
                            {
                                title: "Are you an insurance broker/agent?",
                                buttonText: "Get a Quote",
                                image: "./images/portalImage1.png",
                            },
                        ].map((card, i) => (
                            <a
                                key={i}
                                href="/check-policy"
                                className="relative block rounded-lg overflow-hidden h-[300px] justify-center items-center"
                            >
                                <img
                                    src={card.image}
                                    alt={card.title}
                                    className="absolute inset-0 w-full h-full object-cover"
                                />
                                
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/20 p-6 flex flex-col justify-center items-center">
                                    <h3 className="text-[32px] font-bold text-white mb-4 text-center w-[80%] sm:mb-4">
                                        {card.title}
                                    </h3>
                                    <button className="flex items-center gap-2 px-6 py-3 bg-[#F1F5F9] text-[#4500FF] rounded-md hover:bg-[#F1F5F9] w-fit">
                                        {card.buttonText}
                                        {card.icon}
                                    </button>
                                </div>
                            </a>
                        ))}
                    </div>

                </div>
            </div>
            <Footer />
        </div>
    );
};

export default InsurancePage;
