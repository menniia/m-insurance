import { useEffect, useState } from "react";
import { CaretDown, XCircle } from "@phosphor-icons/react";
import { motion, AnimatePresence } from "framer-motion";
import RenewPolicyPopup from "./RenewPolicyPopup";

const MotorInsurancePopUp = ({ isOpen, onClose }) => {
    const [showActions, setShowActions] = useState(false);
    const [selectedVehicle, setSelectedVehicle] = useState("GX-1923-24");
    const [isRenewPopupOpen, setIsRenewPopupOpen] = useState(false);

    // Mock data
    const vehicles = [
        { number: "GX-1923-24", expiryDate: "12/12/2023" }, // Expired
        { number: "GH-5678-90", expiryDate: "12/12/2025" }, // Active
    ];

    const currentVehicle = vehicles.find((v) => v.number === selectedVehicle);

    // Check if date is expired
    const isExpired = (dateString) => {
        const [day, month, year] = dateString.split("/").map(Number);
        const expiryDate = new Date(year, month - 1, day);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return expiryDate < today;
    };

    const expired = currentVehicle
        ? isExpired(currentVehicle.expiryDate)
        : false;

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
            setShowActions(false); // Reset actions when popup closes
        }

        return () => {
            document.body.style.overflow = "auto";
        };
    }, [isOpen]);

    const handleDateClick = () => {
        if (expired) {
            setShowActions(!showActions);
        }
    };

    const handleRenewClick = () => {
        setIsRenewPopupOpen(true);
    };

    const handleRenewPopupClose = () => {
        setIsRenewPopupOpen(false);
    };

    if (!isOpen) return null;

    return (
        <>
            <motion.div
                className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
            >
                <motion.div
                    className="bg-white w-full max-w-[560px] rounded-xl overflow-hidden"
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    transition={{
                        duration: 0.3,
                        type: "spring",
                        damping: 25,
                        stiffness: 300,
                    }}
                >
                    {/* Header */}
                    <div className="bg-[#F8FAFC] py-10 px-6">
                        <div className="flex items-center justify-between">
                            <h2 className="font-medium text-xl leading-tight text-[#212121]">
                                Motor Insurance
                            </h2>
                            <button
                                className="text-[#212121] cursor-pointer"
                                onClick={onClose}
                            >
                                <XCircle size={24} />
                            </button>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="p-6 mt-6">
                        <div className="mb-6">
                            <h3 className="mb-3 font-medium text-sm leading-tight text-[#212121]">
                                Your General Policies{" "}
                                <span className="text-red-500">*</span>
                            </h3>

                            <div className="relative mb-6">
                                <select
                                    value={selectedVehicle}
                                    onChange={(e) => {
                                        setSelectedVehicle(e.target.value);
                                        setShowActions(false); // Reset actions when vehicle changes
                                    }}
                                    className="w-full bg-[#FFFFFF] border border-[#E2E8F0] rounded-lg px-4 py-3 pr-10 text-sm text-[#212121] focus:outline-none focus:ring-2 focus:ring-[#4500FF] focus:border-transparent transition-all appearance-none cursor-pointer"
                                >
                                    {vehicles.map((vehicle) => (
                                        <option
                                            key={vehicle.number}
                                            value={vehicle.number}
                                        >
                                            {vehicle.number}
                                        </option>
                                    ))}
                                </select>
                                <CaretDown
                                    size={16}
                                    className="pointer-events-none absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-600"
                                />
                            </div>

                            <div className="mb-8">
                                <p className="text-sm text-[#667085] font-medium">
                                    Current Expiry Date is{" "}
                                    <motion.span
                                        className={`${
                                            expired
                                                ? "text-[#E11D48] font-semibold cursor-pointer hover:text-red-600"
                                                : "text-[#667085] font-semibold"
                                        } font-semibold transition-colors`}
                                        onClick={handleDateClick}
                                        whileHover={
                                            expired ? { scale: 1.05 } : {}
                                        }
                                        whileTap={
                                            expired ? { scale: 0.95 } : {}
                                        }
                                    >
                                        {currentVehicle?.expiryDate}
                                    </motion.span>
                                </p>
                            </div>

                            {/* Action Buttons */}
                            <AnimatePresence>
                                {showActions && expired && (
                                    <motion.div
                                        className="space-y-4 mt-20"
                                        initial={{
                                            opacity: 0,
                                            height: 0,
                                            y: -20,
                                        }}
                                        animate={{
                                            opacity: 1,
                                            height: "auto",
                                            y: 0,
                                        }}
                                        exit={{ opacity: 0, height: 0, y: -20 }}
                                        transition={{
                                            duration: 0.4,
                                            type: "spring",
                                            damping: 25,
                                            stiffness: 300,
                                        }}
                                    >
                                        <motion.button
                                            onClick={handleRenewClick}
                                            className="w-full bg-[#4500FF] text-[#FFFFFF] py-4 px-6 rounded-3xl cursor-pointer font-semibold leading-[100%] tracking-[1%]"
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: 0.1 }}
                                            whileTap={{ scale: 0.98 }}
                                        >
                                            RENEW
                                        </motion.button>

                                        <motion.button
                                            className="w-full border border-[#4500FF] text-[#212121] py-4 px-6 rounded-3xl font-semibold cursor-pointer leading-[100%] tracking-[1%]"
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: 0.2 }}
                                            whileTap={{ scale: 0.97 }}
                                        >
                                            GET A QUOTE
                                        </motion.button>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="p-6 text-center">
                        <motion.button
                            onClick={onClose}
                            className="border border-[#F8FAFC] py-4 px-8 rounded-sm text-[#043752] cursor-pointer leading-[100%] tracking-[1%]"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            Close
                        </motion.button>
                    </div>
                </motion.div>
            </motion.div>

            {/* Renew Policy Popup */}
            <RenewPolicyPopup
                isOpen={isRenewPopupOpen}
                onClose={handleRenewPopupClose}
                currentExpiryDate={currentVehicle?.expiryDate || ""}
                vehicleNumber={selectedVehicle}
            />
        </>
    );
};

export default MotorInsurancePopUp;
