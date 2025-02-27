import { FaLinkedinIn, FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import logo from "../assets/images/logo2.svg";


const Footer = () => {
    return (
        <footer className="bg-[#113645] text-gray-200 relative">
            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 ml-10 mr-10 mb-20">
                    <div className="mb-15">
                        <h2 className="text-gray-200 font-bold">Links</h2>
                        <hr className="border-t border-gray-500 mt-3 pt-3 text-sm" />
                        <ul>
                            <li className="mb-4">
                                <a href="/getquote">GET A QUOTE</a>
                            </li>
                            <li className="mb-4">
                                <a href="/check-policy">
                                    CHECK YOUR POLICY
                                </a>
                            </li>
                            <li className="mb-10">
                                <a href="#terms-and-conditions">
                                    TERMS AND CONDITIONS
                                </a>
                            </li>
                        </ul>

                        <div>
                            <a href="#" className="flex flex-wrap">
                                <img
                                    src={logo}
                                    alt="mojo-logo"
                                    className="w-20 h-auto mr-2"
                                />
                                <span className="text-gray-200 text-[16px] mt-2">
                                    Insurance
                                </span>
                            </a>
                            <hr className="border-t border-gray-500 mt-3 pt-3 text-sm" />
                            <div>
                                <p className="text-sm">
                                    Mojo payments LTD. formerly known as Alias
                                    Solutions Limited, is a payment service
                                    provider offering merchants and businesses
                                    multiple channels to accept and process
                                    payments from customers.
                                </p>
                                <div className="mt-3 text-gray-400 text-sm">
                                    <p>
                                        &copy; {new Date().getFullYear()}{" "}
                                        Mojo Payment Limited
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div>
                        <h2 className="text-gray-200 font-bold">
                            Get in touch
                        </h2>
                        <hr className="border-t border-gray-500 mt-3 pt-3 text-sm" />
                        <p className="mb-4">
                            Email: support.ghana@mojo-pay.com
                        </p>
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
