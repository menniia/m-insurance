import { Bell, CaretDown, UserCircle } from "@phosphor-icons/react";
import { Link } from "react-router";

const CustomerPortalHeader = () => {
    return (
        <header className="bg-[#F7F7F7]">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <Link to="/" className="flex items-center">
                        <img
                            src="/images/mojoLogo.svg"
                            alt="mojo-logo"
                            className=" w-[150px] h-[25px]"
                        />
                        <span className="text-[#69e07a] font-bold text-lg tracking-[0.18px] leading-[16.2px] whitespace-nowrap">
                            Insurance
                        </span>
                    </Link>

                    <div className="flex items-center space-x-4">
                        <button className="relative">
                            <Bell size={24} fill="" />
                            <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-[#DF1C41]"></span>
                        </button>
                        <div className="bg-[#FFFFFF] flex items-center p-[6px] rounded-lg cursor-pointer">
                            <button className="bg-[#FBFDFE] p-2 rounded-full">
                                <UserCircle size={16} />
                            </button>
                            <div className="flex items-center ml-2">
                                <span className="font-medium text-[#212121] mr-2">
                                    Hakeem Adjei
                                </span>
                                <CaretDown
                                    size={16}
                                    className="text-[#94A3B8]"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default CustomerPortalHeader;
