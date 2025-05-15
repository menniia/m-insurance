// import logo from "../assets/images/logo.svg";

const Header = () => {
    return (
        <div className="flex items-center">
            <div className="flex items-center gap-2">
                <img
                    className="relative w-[150px] h-8"
                    alt="Mojo Logo"
                    // src={logo}
                    src="/images/logo.svg"
                />
                <div className="text-[#69e07a] text-lg font-medium">
                    Insurance
                </div>
            </div>
        </div>
    );
};

export default Header;
