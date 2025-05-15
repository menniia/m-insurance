import { BookOpenText, HandCoins, SquaresFour } from "@phosphor-icons/react";
import { Link } from "react-router";

const Navigation = ({ activeTab }) => {
    const navItems = [
        {
            id: "home",
            title: "Home",
            subtitle: "Overview",
            icon: <SquaresFour size={16} />,
            path: "/",
        },
        {
            id: "claims",
            title: "Claims Center",
            subtitle: "Make Claims",
            icon: <HandCoins size={16} />,
            path: "/claims",
        },
        {
            id: "payments",
            title: "Payments Center",
            subtitle: "Payment History",
            icon: <BookOpenText size={16} />,
            path: "/payments",
        },
        {
            id: "documents",
            title: "Documents",
            subtitle: "Record of all documents",
            icon: <SquaresFour size={16} />,
            path: "/documents",
        },
    ];
    return (
        <div className="relative bg-[#FFFFFF] rounded-xl border border-#F7F7F7]">
            <div className="flex flex-col md:flex-row">
                {navItems.map((item) => (
                    <Link
                        key={item.id}
                        to={item.path}
                        className={`flex items-center gap-3 transition-colors duration-200 border-b md:border-b ${
                            activeTab === item.id
                                ? "bg-[#E0E7FF] border-b-2 border-[#4500FF] text-[#4500FF]"
                                : "bg-[#F7F7F7] text-[#94A3B8]"
                        }`}
                    >
                        <div
                            className={`flex justify-center items-center p-2 rounded-full ${
                                activeTab === item.id
                                    ? "bg-[#FFFFFF] text-[#4500FF]"
                                    : "bg-[#E2E8F0] text-[#212121]"
                            }`}
                        >
                            {item.icon}
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default Navigation;
