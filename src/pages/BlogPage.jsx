import { Link } from "react-router";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { Book } from "lucide-react";

const BlogPage = () => {
    let today = new Date();

    let day = String(today.getDate()).padStart(2, "0");
    let monthNames = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];
    let month = monthNames[today.getMonth()];
    let year = String(today.getFullYear());

    let formattedDate = `${day} ${month} ${year}`;
    return (
        <div>
            <Navbar />
            <section className="min-h-screen flex flex-col items-center pt-10">
                <div className="flex flex-col items-center text-center max-w-5xl px-3 mt-25">
                    <p className="text-blue-900 text-sm mb-2">WRITTEN BY BEVERLY &#x2503; <span className="font-semibold">{formattedDate}</span> </p>
                    <div>
                        <h2 className="flex items-center text-3xl md:text-4xl font-medium text-gray-800 mb-4 mx-auto w-[90%] lg:w-full">How Mojo Insurance Simplifies Your Insurance Payments</h2>
                    </div>
                    <div className="w-full h-64 sm:h-80 md:h-96 rounded-lg overflow-hidden shadow-2xl mt-5">
                        <img src="./images/blogImage.png" alt="Blog Image" className="w-full h-full object-cover" />
                    </div>
                    <div className="text-left mt-7">
                        <p className="text-blue-950">Choosing the right insurance plan can be tricky, especially with so many providers out there. Asking the right questions can make all the difference in finding
                            the perfect coverage for your needs. Here's a checklist to help you make an informed decision. We'll also show you how Mojo Insurance answers these questions to ensure
                            you have a transparent and customer-friendly experience.
                        </p>
                    </div>
                    <ol className="text-left mt-10">
                        <li className="font-semibold text-[23px] mb-3">1. What Does This Plan Cover(and Not Cover)?</li>
                        <p className="text-blue-950 mb-3">Before choosing an insurance plan, it's crucial to understand exactly what is and isn't covered.
                            Too often, people realize too late that their policy doesn't include certain key benefits.
                        </p>
                        <h4 className="font-semibold text-[18px]">Why it matters:</h4>
                        <p className="text-blue-950 mb-3">Knowing what's covered helps you avoid unexpected expenses when filing claims. You should be clear about
                            things like coverage limits, deductibles, exclusions, and conclusions.
                        </p>
                        <h4 className="font-semibold text-[18px] mb-3">How Mojo Helps:</h4>
                        <p className="text-blue-950">Mojo Insurance provides a detailed breakdown of each plan's coverage. We highlight what's included, what's not,
                            and any potential exclusions or limits, all in clear language. No confusing fine print here!
                        </p>
                    </ol>
                </div>
            </section>

            {/* More Guides and Tips */}
            <section className="min-h-screen flex flex-col items-center pt-10 mt-20">
                {/* Blog Section */}
                <div className="max-w-5xl px-3 mb-16">
                    <h2 className="text-[18px] text-[#E54120] font-medium leading-[18px] text-center mb-2">
                        More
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
                            <Link
                                key={i}
                                href="#"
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
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Action Cards */}
                <div className="max-w-5xl px-3 mb-16">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                        {[
                            {
                                title: "Explore a range of tools for your insurance needs",
                                buttonText: "Check your policy",
                                icon: <Book className="h-5 w-5" />,
                                image: "./images/portalImage2.png",
                            },
                            {
                                title: "Are you an insurance broker/agent?",
                                buttonText: "Become an agent",
                                image: "./images/portalImage1.png",
                            },
                        ].map((card, i) => (
                            <a
                                key={i}
                                href="#"
                                className="group block bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow"
                            >
                                <div className="relative w-full h-[300px]">
                                    <img
                                        src={card.image}
                                        alt={card.title}
                                        className="w-full h-full object-cover rounded-lg"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/20 p-6 flex flex-col justify-center items-center">
                                        <h3 className="text-[24px] font-bold text-white mb-4 text-center w-[80%] sm:mb-4">
                                            {card.title}
                                        </h3>
                                        <button className="flex items-center gap-2 px-6 py-3 bg-[#F1F5F9] text-[#4500FF] rounded-md hover:bg-[#F1F5F9] w-fit">
                                            {card.buttonText}
                                            {card.icon}
                                        </button>
                                    </div>
                                </div>
                            </a>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    )
}

export default BlogPage;
