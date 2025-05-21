import { FaLinkedinIn, FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import logo from "../assets/images/logoblack.svg";
import { Link } from "react-router";

const Footer = () => {
    return (
        <footer className="bg-[#113645] text-gray-200 relative">
            <div className="container mx-auto px-4 py-12">
                <div className="flex flex-col md:flex-row md:justify-between mb-20">
                    {/* Left Column: Links and Description */}
                    <div className="w-full md:w-[774px] mb-12 md:mb-0">
                        <h2 className="text-gray-200 font-bold">Links</h2>
                        <hr className="border-t border-gray-500 mt-3 pt-3 text-sm" />
                        <ul>
                            <li className="mb-4">
                                <Link to="/new-get-quote">GET A QUOTE</Link>
                            </li>
                            <li className="mb-4">
                                <Link to="/check-policy">
                                    CHECK YOUR POLICY
                                </Link>
                            </li>
                            <li className="mb-10">
                                <Link to="/terms-and-conditions">
                                    TERMS AND CONDITIONS
                                </Link>
                            </li>
                        </ul>

                        <div>
                            <Link
                                to="/"
                                className="flex flex-wrap items-center"
                            >
                                <img
                                    src={logo}
                                    alt="mojo-logo"
                                    className="w-38 h-auto"
                                />
                                <span className="text-[#69E07A] font-bold leading-[90%] tracking-[1%]">
                                    Insurance
                                </span>
                            </Link>
                            <hr className="border-t border-gray-500 mt-3 pt-3 text-sm" />
                            <div>
                                <p className="text-sm">
                                    MOJO PAYMENTS LTD is an{" "}
                                    <a
                                        href="https://www.bog.gov.gh/supervision-regulation/registered-institutions/list-of-licensed-psps/"
                                        target="_blank"
                                        className="underline"
                                    >
                                        Enhanced Payment Service Provider
                                        Licensed by the Bank of Ghana
                                    </a>{" "}
                                    in 2023, dedicated to fostering financial
                                    inclusivity and driving economic growth.
                                </p>
                                <div className="mt-3 text-gray-400 text-sm">
                                    <p>
                                        &copy; {new Date().getFullYear()} Mojo
                                        Payment Limited
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Spacer - hidden on mobile */}
                    <div className="hidden md:block w-[163px]" />

                    {/* Right Column: Get in Touch */}
                    <div className="w-full md:w-[363px]">
                        <h2 className="text-gray-200 font-bold">
                            Get in touch
                        </h2>
                        <hr className="border-t border-gray-500 mt-3 pt-3 text-sm" />
                        <div className="mb-4">
                            <a href="mailto:support@mojo-pay.com">
                                Email: support@mojo-pay.com
                            </a>
                        </div>
                        <p className="mb-4">
                            Office Number: +233 (0) 303 955 346
                        </p>
                        <p className="mb-4">
                            Sales/Customer Support: +233 (0) 548 728 072
                        </p>
                        <p className="mb-4">
                            Working hours: 08:00 to 17:00 GMT
                        </p>
                        <p className="mb-10">
                            Address: No.5 Sam Nujoma Close, North Ridge <br />
                            Adjacent the Visa Section of the German <br />
                            Embassy Accra-Ghana
                        </p>
                        <div className="flex gap-9">
                            <a
                                href="https://www.linkedin.com/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-2xl"
                            >
                                <FaLinkedinIn />
                            </a>
                            <a
                                href="https://www.instagram.com/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-2xl"
                            >
                                <FaInstagram />
                            </a>
                            <a
                                href="https://x.com/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-2xl"
                            >
                                <FaXTwitter />
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            <div className="absolute bottom-0 left-0 z-10 p-4 w-full">
                <div className="absolute bottom-0 left-0 z-10 p-25">
                    <img
                        src="/images/blue.png"
                        alt="Green Image"
                        className="absolute w-22 h-auto left-0 bottom-0 md:w-41 z-11"
                    />
                    <img
                        src="/images/green.png"
                        alt="Blue Image"
                        className="absolute w-22 h-auto left-15 bottom-0 md:w-46 md:left-30"
                    />
                </div>
            </div>
        </footer>
    );
};

export default Footer;
