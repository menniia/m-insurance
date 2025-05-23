import { Link, useNavigate } from "react-router-dom";
import { BookOpenText } from "@phosphor-icons/react";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { useEffect, useRef, useState } from "react";

const InsurancePage = () => {
    const navigate = useNavigate(); // ✅ Initialize useNavigate()
    const [currentImage, setCurrentImage] = useState("./images/carImage.png");
    // changes
    const [currentBoxShadow, setCurrentBoxShadow] = useState(
        "30px -30px 35px 10px rgba(105, 224, 122, 0.1)"
    );
    const [currentAnimation, setCurrentAnimation] = useState(
        "./images/insurance=MOTOR.jpg"
    );

    useEffect(() => {
        const animation = ["car", "travel", "marine"];
        const images = [
            "/images/carImage.png",
            "/images/travelImage.png",
            "/images/marineImage.png",
        ];

        // changes
        const boxShadows = [
            "40px -40px 50px 10px rgba(105, 224, 122, 0.1)",
            "40px -40px 50px 10px rgba(151, 71, 225, 0.1)",
            "40px -40px 50px 10px rgba(239, 143, 83, 0.1)",
        ];

        let currentIndex = 0;

        const interval = setInterval(() => {
            currentIndex = (currentIndex + 1) % animation.length;
            setCurrentAnimation(animation[currentIndex]);
            setCurrentImage(images[currentIndex]);
            // changes
            setCurrentBoxShadow(boxShadows[currentIndex]);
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

    const providers = [
        { name: "Activa", image: "./images/activa.png" },
        { name: "Assurance", image: "./images/assurance.png" },
        { name: "Donewel", image: "./images/donewel.png" },
        { name: "Enterprise", image: "./images/enterprise.png" },
        { name: "Hollard", image: "./images/hollard.png" },
        { name: "Sanlam", image: "./images/sanlam.png" },
        { name: "Star Assurance", image: "./images/star.png" },
        { name: "Sunu", image: "./images/sunu.png" },
        { name: "Vanguard", image: "./images/vanguard.png" },
    ];
    const duplicatedProviders = [...providers, ...providers];

    const scrollRef = useRef(null);
    useEffect(() => {
        const scrollContainer = scrollRef.current;
        if (!scrollContainer) return;

        let animationId;

        const scrollStep = () => {
            scrollContainer.scrollLeft += 1;

            const scrollWidth = scrollContainer.scrollWidth / 2;

            // Reset when halfway through duplicated content
            if (scrollContainer.scrollLeft >= scrollWidth) {
                scrollContainer.scrollLeft = 0;
            }

            animationId = requestAnimationFrame(scrollStep);
        };

        animationId = requestAnimationFrame(scrollStep);

        return () => cancelAnimationFrame(animationId);
    }, []);

    const steps = [
        {
            id: 1,
            title: "Get a quote or renew a policy",
            description:
                "Select a plan that fits your needs. Get all your insurance from various providers. You can also ask for a quote for free.",
            image: "./images/screen1.png",
        },
        {
            id: 2,
            title: "Pay securely",
            description:
                "Make payment and receive your insurance policy instantly",
            image: "./images/screen2.png",
        },
    ];

    const [activeStep, setActiveStep] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveStep((prev) => (prev + 1) % steps.length);
        }, 9000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div>
            <div className="bg-[#F7F7F7] pb-12">
                <Navbar />
                {/* Hero Section */}
                <div className="container mx-auto px-4 pt-6 md:pt-9">
                    <div className="max-w-[1167px] mx-auto flex flex-col items-center text-center mb-16">
                        <div className="space-y-6 flex flex-col items-center text-center">
                            <Link
                                to="/get-a-quote"
                                className="font-semibold bg-[#FFFDFA] rounded-3xl border-solid border border-gray-100 px-4 md:px-[14px] py-[8px] hover:shadow-lg transition-all duration-300 transform text-xs text-[#4500FF] leading-[18px]"
                            >
                                COMPARE AND BUY AT THE BEST RATES
                            </Link>

                            <div className="flex flex-col items-center">
                                <h1 className="text-3xl text-[#212121] md:text-[67px] font-bold mb-6 text-center max-w-[1440px]">
                                    Secure your{" "}
                                    <img
                                        src={getAnimationImage()}
                                        alt=""
                                        className="inline-block w-16 h-16 mx-2"
                                    />{" "}
                                    insurance in minutes
                                </h1>
                            </div>
                            <p className="font-medium leading-[22.4px] tracking-[-0.24px] text-[#212121] text-base max-w-2xl">
                                Take Control of Your Well-Being. Secure your
                                Peace of Mind with the Right Insurance Coverage
                            </p>
                            <div className="flex items-center flex-col md:flex-row gap-4 mb-20 w-full md:w-auto">
                                <Link
                                    to="/get-a-quote"
                                    className="px-8 py-4 bg-[#4500ff] font-bold text-[#ffffff] rounded-3xl leading-[100%]"
                                >
                                    Get a quote
                                </Link>
                                <Link
                                    to="/check-policy"
                                    className="px-6 py-4 text-[18px] font-semibold text-[#212121] rounded-md hover:text-[#4500FF] leading-[150%]"
                                >
                                    Check Your Policy
                                </Link>
                            </div>
                        </div>

                        <div className="relative max-w-[1167px] w-full h-[512px] mx-auto md:h-[600px]">
                            <img
                                src={currentImage}
                                alt="Insurance"
                                className="w-full h-full object-cover transition-opacity duration-100 rounded-xl"
                                style={{
                                    boxShadow: currentBoxShadow,
                                }}
                            />
                            <div className="absolute top-0 left-20 h-full w-[76px] border-l-[1px] opacity-40 border-[#878682] z-10 pointer-events-none" />
                            <div className="absolute top-0 left-[81px] h-full w-[76px] border-l-[1px] opacity-40 border-[#cac9c7] z-10 pointer-events-none" />
                        </div>
                    </div>

                    {/* Trusted Providers - Hidden on mobile */}
                    <section className="max-w-[1140px] mx-auto px-4 mb-16">
                        <h2 className="text-xl font-semibold text-left mb-5">
                            Trusted Service Providers
                        </h2>
                        <div
                            ref={scrollRef}
                            className="overflow-hidden relative"
                        >
                            <div className="flex gap-6 py-4 w-max">
                                {duplicatedProviders.map((provider, index) => (
                                    <div
                                        key={`${provider.name}-${index}`}
                                        className="min-w-[140px] h-[80px] bg-[#FAFAFA] px-[14px] py-3 border border-[#E2E8F0] rounded-lg flex justify-center items-center transition-transform"
                                    >
                                        <img
                                            src={provider.image}
                                            alt={provider.name}
                                            className="max-w-full max-h-[60px] object-contain"
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>
                </div>
            </div>

            {/* Quick Steps */}
            <section className="bg-[#FCFDFD] py-12">
                <div className="bg-[#FFFFFF] px-4 md:px-10 -mt-20 rounded-2xl mx-4 md:mx-8 lg:mx-auto max-w-[1140px] py-24 relative z-10">
                    <div className="container mx-auto">
                        <div className="text-center mb-10 md:mb-20">
                            <div className="space-y-2 md:space-y-4">
                                <h2 className="font-medium text-[#E54120] text-lg">
                                    Quick Steps
                                </h2>
                                <h3 className="font-medium text-3xl md:text-5xl leading-[90%]">
                                    Reliable and easy
                                </h3>
                            </div>
                        </div>

                        <div className="max-w-[1060px] mx-auto flex flex-col lg:flex-row gap-6 lg:gap-10">
                            {/* Mobile and Tablet View */}
                            <div className="flex flex-col w-full lg:w-[45%] lg:space-y-20">
                                {/* Steps */}
                                <div className="order-1 space-y-6">
                                    {steps.map((step, index) => (
                                        <div
                                            key={step.id}
                                            className={`p-4 md:p-6 rounded-lg transition-all duration-300 ${
                                                activeStep === index
                                                    ? "bg-[#E7F6EC] scale-105"
                                                    : "opacity-70"
                                            }`}
                                            onClick={() => setActiveStep(index)}
                                        >
                                            <div className="flex items-start gap-2 md:gap-4">
                                                <div
                                                    className={`flex-shrink-0 w-6 h-6 md:w-8 md:h-8 rounded-full flex items-center justify-center ${
                                                        activeStep === index
                                                            ? "bg-[#69E07A] text-white"
                                                            : "bg-[#94A3B8] text-[#FFFFFF] opacity-50"
                                                    }`}
                                                >
                                                    {step.id}
                                                </div>
                                                <div>
                                                    <h4
                                                        className={`md:text-lg font-medium mb-1 md:mb-2 ${
                                                            activeStep === index
                                                                ? "text-[#212121]"
                                                                : "text-gray-700 opacity-50"
                                                        }`}
                                                    >
                                                        {step.title}
                                                    </h4>
                                                    <p className="text-sm text-[#475569]">
                                                        {step.description}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Image for mobile and tablet views */}
                                <div className="order-2 bg-[#E7F6EC] w-full rounded-xl flex items-center justify-center p-4 lg:hidden mt-6">
                                    <img
                                        src={steps[activeStep].image}
                                        alt={steps[activeStep].title}
                                        className="rounded-xl object-contain w-full h-auto max-h-[400px]"
                                    />
                                </div>

                                <div className="order-3 flex flex-row gap-4 mt-6 justify-center items-center">
                                    <Link
                                        to="/new-get-quote"
                                        className="w-full md:w-auto px-5 py-3 md:px-8 md:py-5 md:text-base lg:text-lg bg-[#4500FF] text-[#FFFFFF] font-semibold rounded-3xl text-center leading-[100%]"
                                    >
                                        Get a quote
                                    </Link>
                                    <Link
                                        to="/check-policy"
                                        className="w-full md:w-auto md:text-base lg:text-lg text-[#212121] hover:text-[#4500FF] font-semibold rounded-3xl text-center leading-[150%]"
                                    >
                                        Check Your Policy
                                    </Link>
                                </div>
                            </div>

                            {/* Image for Desktop View */}
                            <div className="hidden lg:flex bg-[#E7F6EC] w-[55%] rounded-xl items-center justify-center p-4">
                                <img
                                    src={steps[activeStep].image}
                                    alt={steps[activeStep].title}
                                    className="rounded-xl object-contain w-full h-auto max-h-[595px]"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Blog Section */}
            <section className="container mx-auto px-4 py-24 mb-16">
                <div className="text-center mb-12">
                    <div className="space-y-4">
                        <h2 className="text-[#E54120] font-medium text-lg">
                            Our Blog
                        </h2>
                        <h3 className="text-[#212121] font-medium text-3xl md:text-5xl">
                            Guides and tips
                        </h3>
                    </div>
                </div>

                <div className="max-w-[1140px] mx-auto">
                    <div className="flex flex-col lg:flex-row bg-[#F7F7F7] rounded-3xl overflow-hidden shadow-sm">
                        <div className="w-full lg:w-[570px] h-[250px] lg:h-auto relative">
                            <img
                                src="./images/blogImage.png"
                                alt="Travel insurance concept with passport and leather bag"
                                className="w-full h-full object-cover absolute inset-0"
                            />
                        </div>
                        <div className="flex-1 p-6 lg:p-8 lg:pl-6 flex flex-col">
                            <h4 className="font-bold text-xl lg:text-2xl mb-4 lg:mb-10">
                                How Mojo Insurance Simplifies Your Insurance
                                Payments
                            </h4>
                            <p className="text-base lg:text-lg text-[#043752] text-justify mb-6 lg:mb-auto">
                                Choosing the right insurance plan can be tricky,
                                especially with so many providers out there.
                                Asking the right questions can make all the
                                difference in finding the perfect coverage for
                                your needs. Here's a checklist to help you make
                                an informed decision. We'll also show you how
                                Mojo Insurance answers these questions to ensure
                                you have a transparent and customer-friendly
                                experience.
                            </p>
                            <Link
                                to="/read-more"
                                className="font-semibold text-lg items-center text-[#212121] hover:text-[#4500FF] transition-colors mt-10"
                            >
                                Read More
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <div className="max-w-[1140px] mx-auto px-4 lg:px-0 mb-16">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    {[
                        {
                            title: "Explore a range of tools for your insurance needs",
                            buttonText: "Check your policy",
                            icon: <BookOpenText size={20} />,
                            image: "./images/portalImage2.png",
                            link: "/check-policy",
                        },
                        {
                            title: "Looking for a quote to make that insurance purchase",
                            buttonText: "Get a Quote",
                            image: "./images/portalImage1.png",
                            link: "/get-a-quote",
                        },
                    ].map((card, i) => (
                        <div
                            key={i}
                            className="relative block rounded-2xl overflow-hidden h-[406px] items-end"
                        >
                            <img
                                src={card.image}
                                alt={card.title}
                                className="absolute inset-0 w-full h-full object-cover"
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/20 p-6 flex flex-col justify-between">
                                <h3 className="text-2xl md:text-3xl font-bold text-[#FFFFFF] w-full md:w-[334px] self-start">
                                    {card.title}
                                </h3>

                                <div className="flex justify-center">
                                    <Link
                                        to={card.link}
                                        className="flex font-medium justify-center gap-2 py-4 md:py-6 bg-[#F1F5F9] text-[#4500FF] rounded-md hover:bg-[#F1F5F9] w-full"
                                    >
                                        {card.icon}
                                        {card.buttonText}
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default InsurancePage;
