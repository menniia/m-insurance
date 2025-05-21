// import logo from "../assets/images/logo.svg";

import { Link } from "react-router";

const Header = () => {
    return (
        <div className="flex items-center">
            <Link to="/" className="flex items-center">
                <img
                    className="relative w-[150px] h-8"
                    alt="Mojo Logo"
                    // src={logo}
                    src="/images/logo.svg"
                />
                <div className="text-[#69e07a] text-lg font-medium">
                    Insurance
                </div>
            </Link>
        </div>
    );
};

export default Header;
