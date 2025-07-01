import { Bell, CaretDown, UserCircle } from "@phosphor-icons/react";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import { motion } from "framer-motion";
import NotificationsDropdown from "../../dropdowns/NotificationsDropdown";
import UserProfileDropdown from "../../dropdowns/UserProfileDropdown";

const CustomerPortalHeader = () => {
    const [isNotificationOpen, setIsNotificationOpen] = useState(false);
    const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);

    //these are mock data for notifications
    const [notifications, setNotifications] = useState([
        {
            id: 1,
            message: "Payment Successful",
            time: "1h",
            isRead: false,
        },
        {
            id: 2,
            message: "Payment Successful",
            time: "1h",
            isRead: false,
        },
        {
            id: 3,
            message: "Payment Successful",
            time: "1h",
            isRead: false,
        },
        {
            id: 4,
            message: "Payment Successful",
            time: "1h",
            isRead: false,
        },
        {
            id: 5,
            message: "Your claim has been denied",
            details: "Reason: Insufficient documentation",
            time: "1h",
            isRead: false,
        },
        {
            id: 6,
            message: "Your application has been approved",
            time: "1h",
            isRead: false,
        },
    ]);

    const unreadNotifications = notifications.filter((n) => !n.isRead).length;

    const handleClearAll = () => {
        setNotifications([]);
    };

    const handleNotificationsClick = () => {
        setIsNotificationOpen(!isNotificationOpen);
    };

    const handleProfileClick = () => {
        setIsProfileDropdownOpen(!isProfileDropdownOpen);
    };

    // clear dropdown when a click outside it happens
    useEffect(() => {
        const handleClickOutside = (event) => {
            const target = event.target;

            if (
                isNotificationOpen &&
                !target.closest(".notifications-container")
            ) {
                setIsNotificationOpen(false);
            }

            if (
                isProfileDropdownOpen &&
                !target.closest(".profile-container")
            ) {
                setIsProfileDropdownOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [isNotificationOpen, isProfileDropdownOpen]);

    return (
        <>
            {isNotificationOpen && (
                <motion.div
                    className="fixed inset-0 bg-black/50 z-40"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                />
            )}

            {/* {isProfileDropdownOpen && (
                <motion.div
                    className="fixed inset-0 bg-black/50 z-40"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                />
            )} */}
            <header className="bg-[#F7F7F7]">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <div className="flex justify-between items-center">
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
                            <div className="relative notifications-container">
                                <button className="relative cursor-pointer">
                                    <Bell
                                        size={24}
                                        onClick={handleNotificationsClick}
                                    />
                                    {unreadNotifications > 0 && (
                                        <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-[#DF1C41]"></span>
                                    )}
                                </button>

                                <NotificationsDropdown
                                    isOpen={isNotificationOpen}
                                    onClose={() => setIsNotificationOpen(false)}
                                    notifications={notifications}
                                    onClearAll={handleClearAll}
                                />
                            </div>

                            <div className="relative profile-container">
                                <div
                                    onClick={handleProfileClick}
                                    className="bg-[#FFFFFF] flex items-center p-[6px] rounded-lg cursor-pointer"
                                >
                                    <div className="bg-[#FBFDFE] p-2 rounded-full">
                                        <UserCircle size={16} />
                                    </div>
                                    <div className="flex items-center ml-2">
                                        <span className="font-medium text-[#212121] mr-2">
                                            Menniia Donatus
                                        </span>
                                        <CaretDown
                                            size={16}
                                            className={`text-[#94A3B8] transition-transform ${
                                                isProfileDropdownOpen
                                                    ? "rotate-180"
                                                    : ""
                                            }`}
                                        />
                                    </div>
                                </div>

                                <UserProfileDropdown
                                    isOpen={isProfileDropdownOpen}
                                    onClose={() =>
                                        setIsProfileDropdownOpen(false)
                                    }
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </header>
        </>
    );
};

export default CustomerPortalHeader;
