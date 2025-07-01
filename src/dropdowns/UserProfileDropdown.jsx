import { useNavigate } from "react-router";
import { motion } from "framer-motion";
import { Gear, SignOut } from "@phosphor-icons/react";

const UserProfileDropdown = ({ isOpen, onClose }) => {
    const navigate = useNavigate();

    if (!isOpen) return null;

    const handleLogout = () => {
        // logout will be handled here
        console.log("logging out...");
        onClose();
    };

    const handleSettings = () => {
        navigate("/settings");
        onClose();
    };

    return (
        <motion.div
            className="absolute top-full right-0 mt-2 bg-[#FFFFFF] w-[231px] rounded-lg border border-[#F1F5F9] overflow-hidden z-50"
            initial={{ scale: 0.9, opacity: 0, y: -20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: -20 }}
            transition={{
                duration: 0.3,
                type: "spring",
                damping: 25,
                stiffness: 300,
            }}
        >
            {/* settings */}
            <button
                onClick={handleSettings}
                className="w-full flex items-center gap-3 px-4 py-4 text-left cursor-pointer"
            >
                <Gear className="text-[#94A3B8]" />
                <span className="text-[#190F03] text-sm leading-[160%] -tracking-[0.5%] opacity-70">
                    Settings
                </span>
            </button>
            <hr className="text-[#E2E8F0] mx-auto w-[90%]" />

            {/* logout */}
            <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-4 text-left cursor-pointer"
            >
                <SignOut className="text-[#94A3B8]" />
                <span className="text-[#D03737] text-sm leading-[160%] -tracking-[0.5%]">
                    Logout
                </span>
            </button>
        </motion.div>
    );
};

export default UserProfileDropdown;
