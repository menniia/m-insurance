import {
    BookOpen,
    Certificate,
    HandCoins,
    SquaresFour,
} from "@phosphor-icons/react";
import { useState } from "react";
import { Link, useLocation } from "react-router";
import ModalsManager from "../../modals/ModalsManager";

const Navigation = ({ activeTab }) => {
    const location = useLocation();
    const [isQuickActionsOpen, setIsQuickActionsOpen] = useState(false);

    const navItems = [
        {
            id: "home",
            title: "Home",
            subtitle: "Overview",
            icon: <SquaresFour size={16} />,
            path: "/customer-portal",
        },
        {
            id: "claims",
            title: "Claims Center",
            subtitle: "Make Claims",
            icon: <HandCoins size={16} />,
            path: "/customer-portal/claims-center",
        },
        {
            id: "payments",
            title: "Payments Center",
            subtitle: "Payment History",
            icon: <BookOpen size={16} />,
            path: "/customer-portal/payments-center",
        },
        {
            id: "documents",
            title: "Documents",
            subtitle: "Record of all documents",
            icon: <Certificate size={16} />,
            path: "/customer-portal/documents",
        },
    ];

    return (
        <>
            <div className="relative px-4 sm:px-6 lg:px-8 pt-[14px] bg-[#FCFDFF] border-b border-[#EFEDE9]">
                <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row md:justify-between">
                    {/* Navigation Items */}
                    <div className="flex flex-col gap-1 md:flex-row">
                        {navItems.map((item, index) => {
                            const isActive = activeTab === item.id;
                            const isFirst = index === 0;
                            const isLast = index === navItems.length - 1;

                            return (
                                <Link
                                    key={item.id}
                                    to={item.path}
                                    className={`flex items-center gap-3 px-6 py-3 transition-colors duration-200
                                        ${
                                            isActive
                                                ? "bg-[#E0E7FF] border-b-2 border-[#4500FF] text-[#4500FF]"
                                                : "bg-[#F7F7F7] text-gray-600"
                                        }
                                        ${isFirst ? "lg:rounded-tl-xl" : ""}
                                        ${isLast ? "lg:rounded-tr-xl" : ""}
                                    `}
                                >
                                    <div
                                        className={`flex justify-center items-center p-2 rounded-full ${
                                            isActive
                                                ? "bg-[#FFFFFF] text-[#4500FF]"
                                                : "bg-[#E2E8F0] text-[#212121]"
                                        }`}
                                    >
                                        {item.icon}
                                    </div>
                                    <div className="flex flex-col">
                                        <span
                                            className={`text-sm font-semibold leading-[100%] -tracking-[1%] mb-[6px] ${
                                                isActive
                                                    ? "text-[#4500FF]"
                                                    : "text-[#94A3B8]"
                                            }`}
                                        >
                                            {item.title}
                                        </span>
                                        <span
                                            className={`text-xs leading-[140%] tracking-[1%] ${
                                                isActive
                                                    ? "text-[#4500FF]"
                                                    : "text-[#94A3B8]"
                                            }`}
                                        >
                                            {item.subtitle}
                                        </span>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>

                    {/* Quick Action Button (desktop only placement fix) */}
                    <div className="p-4 md:absolute md:right-4 md:top-1/2 md:-translate-y-1/2 lg:static lg:translate-y-0 lg:self-center">
                        <button
                            onClick={() => setIsQuickActionsOpen(true)}
                            className="block w-full border border-[#F1F5F9] md:w-auto text-center py-4 px-8 bg-[#EEFDE9] text-[#166534] rounded-full text-sm font-medium hover:border-[#08AE4A] transition-all duration-300 leading-[100%] tracking-[1%] cursor-pointer"
                        >
                            Quick Action
                        </button>
                    </div>
                </div>
            </div>

            <ModalsManager
                isQuickActionsOpen={isQuickActionsOpen}
                setIsQuickActionsOpen={setIsQuickActionsOpen}
            />
        </>
    );
};

export default Navigation;
