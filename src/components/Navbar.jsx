import { useState } from "react";
import logo from "../assets/images/logo.svg";
import { Link } from "react-router";
import { Menu, X } from "lucide-react";

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <nav className="py-4 px-4 md:px-[150px] bg-white relative">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <div>
                        <Link to="/" className="inline-flex items-center">
                            <img
                                src={logo}
                                alt="mojo-logo"
                                className=" w-[150px] h-[25px]"
                            />
                            <span className="text-[#69e07a] font-bold text-lg tracking-[0.18px] leading-[16.2px] whitespace-nowrap">
                                Insurance
                            </span>
                        </Link>
                    </div>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    {isMenuOpen ? (
                        <X className="h-6 w-6 text-[#4500FF]" />
                    ) : (
                        <Menu className="h-6 w-6 text-[#4500FF]" />
                    )}
                </button>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-4">
                    <Link
                        to="/login"
                        className="px-4 py-2 text-gray-700 font-bold hover:text-[#4500FF]"
                    >
                        Login
                    </Link>
                    <Link
                        to="/signup"
                        className="px-8 py-3 bg-[#4500ff] border border-gray-300 font-bold text-[#ffffff] hover:bg-[#F1F5F9] hover:text-[#000000] shadow-lg transition-all duration-300 rounded-3xl"
                    >
                        Sign Up
                    </Link>
                </div>
            </div>

            {/* Mobile Menu Dropdown */}
            {isMenuOpen && (
                <div className="absolute top-full left-0 right-0 bg-white shadow-lg py-4 px-4 md:hidden flex flex-col gap-2 z-50">
                    <Link
                        to="/login"
                        className="px-4 py-2 text-[#4500FF] font-bold hover:text-gray-900 w-full text-center"
                    >
                        Login
                    </Link>

                    <Link
                        to="/signup"
                        className="px-8 py-3 bg-[#FFFFFF] border font-bold border-gray-300 text-[#212121] rounded-3xl shadow-lg w-full text-center"
                    >
                        Sign Up
                    </Link>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
