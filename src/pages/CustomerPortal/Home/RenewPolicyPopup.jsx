import { useState, useEffect } from "react";
// import { Phone, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { CaretDown, Phone } from "@phosphor-icons/react";
import PaymentPopup from "./PaymentPopup";

const RenewPolicyPopup = ({
    isOpen,
    onClose,
    currentExpiryDate,
    vehicleNumber,
}) => {
    const [coverPeriod, setCoverPeriod] = useState("");
    const [amount, setAmount] = useState("100.20");
    const [coverOption, setCoverOption] = useState("Third Party");
    const [phoneNumber, setPhoneNumber] = useState("");
    const [projectedExpiryDate, setProjectedExpiryDate] = useState("");
    const [isPaymentPopupOpen, setIsPaymentPopupOpen] = useState(false);

    const coverPeriods = [
        { value: "6months", label: "6 Months", months: 6 },
        { value: "1year", label: "1 Year", months: 12 },
        { value: "2years", label: "2 Years", months: 24 },
    ];

    const coverOptions = [
        "Third Party",
        "Comprehensive",
        "Third Party Fire & Theft",
    ];

    // check if all inputs are filled
    const isFormValid =
        coverPeriod && amount && coverOption && phoneNumber.trim();

    // Calculate projected expiry date
    useEffect(() => {
        if (coverPeriod && currentExpiryDate) {
            const selectedPeriod = coverPeriods.find(
                (period) => period.value === coverPeriod
            );
            if (selectedPeriod) {
                const [day, month, year] = currentExpiryDate
                    .split("/")
                    .map(Number);
                const currentDate = new Date(year, month - 1, day);

                // Add the selected period to current expiry date
                const newDate = new Date(currentDate);
                newDate.setMonth(newDate.getMonth() + selectedPeriod.months);

                const newDay = String(newDate.getDate()).padStart(2, "0");
                const newMonth = String(newDate.getMonth() + 1).padStart(
                    2,
                    "0"
                );
                const newYear = newDate.getFullYear();

                setProjectedExpiryDate(`${newDay}/${newMonth}/${newYear}`);
            }
        } else {
            setProjectedExpiryDate("");
        }
    }, [coverPeriod, currentExpiryDate]);

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
        }

        return () => {
            document.body.style.overflow = "auto";
        };
    }, [isOpen]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (isFormValid) {
            setIsPaymentPopupOpen(true);
        }
    };

    const handlePaymentPopupClose = () => {
        setIsPaymentPopupOpen(false);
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
                    className="bg-white w-full max-w-[560px] p-10 rounded-xl overflow-hidden max-h-[90vh] overflow-y-auto"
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
                    <div className="mb-6">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4 bg-[#FAFAFA] py-2 px-4">
                                <h2 className="text-xs text-[#94A3B8] leading-[100%] tracking-[1.5%]">
                                    Renew
                                </h2>
                            </div>
                            <img src="/images/hollard.png" alt="Policy Image" />
                        </div>
                    </div>

                    <div className="border border-[#F7F7F7] rounded-lg">
                        {/* Form Content */}
                        <form onSubmit={handleSubmit} className="p-6 space-y-6">
                            {/* Cover Period */}
                            <div>
                                <label className="block text-sm font-medium text-gray-900 mb-3">
                                    Cover Period{" "}
                                    <span className="text-red-500">*</span>
                                </label>
                                <div className="relative">
                                    <select
                                        value={coverPeriod}
                                        onChange={(e) =>
                                            setCoverPeriod(e.target.value)
                                        }
                                        className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 pr-10 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#4500FF] focus:border-transparent transition-all appearance-none cursor-pointer"
                                        required
                                    >
                                        <option value="">Select</option>
                                        {coverPeriods.map((period) => (
                                            <option
                                                key={period.value}
                                                value={period.value}
                                            >
                                                {period.label}
                                            </option>
                                        ))}
                                    </select>
                                    <CaretDown
                                        size={16}
                                        className="pointer-events-none absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-600"
                                    />
                                </div>

                                {/* Current and Projected Expiry Dates */}
                                <div className="mt-3 space-y-1.5">
                                    <p className="text-xs text-[#667085]">
                                        Current Expiry Date is{" "}
                                        <span className="font-medium">
                                            {currentExpiryDate}
                                        </span>
                                    </p>
                                    <AnimatePresence>
                                        {projectedExpiryDate && (
                                            <motion.p
                                                className="text-xs text-[#212121]"
                                                initial={{ opacity: 0, y: -10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: -10 }}
                                                transition={{ duration: 0.3 }}
                                            >
                                                Projected Expiry Date is{" "}
                                                <span className="font-semibold">
                                                    {projectedExpiryDate}
                                                </span>
                                            </motion.p>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </div>

                            {/* Amount */}
                            <div>
                                <label className="block text-sm font-medium text-gray-900 mb-3">
                                    Amount{" "}
                                    <span className="text-red-500">*</span>
                                </label>
                                <div className="relative">
                                    <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-600 text-sm font-medium">
                                        GHS
                                    </div>
                                    <input
                                        type="number"
                                        value={amount}
                                        onChange={(e) =>
                                            setAmount(e.target.value)
                                        }
                                        className="w-full bg-[#F7F7F7] border border-gray-200 rounded-lg pl-16 pr-4 py-3 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#4500FF] focus:border-transparent transition-all"
                                        step="0.01"
                                        min="0"
                                        required
                                    />
                                </div>
                            </div>

                            {/* Cover Option */}
                            <div>
                                <label className="block text-sm font-medium text-gray-900 mb-3">
                                    Cover Option{" "}
                                    <span className="text-red-500">*</span>
                                </label>
                                <div className="relative">
                                    <select
                                        value={coverOption}
                                        onChange={(e) =>
                                            setCoverOption(e.target.value)
                                        }
                                        className="w-full bg-[#F7F7F7] border border-gray-200 rounded-lg px-4 py-3 pr-10 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#4500FF] focus:border-transparent transition-all appearance-none cursor-pointer"
                                        required
                                    >
                                        {coverOptions.map((option) => (
                                            <option key={option} value={option}>
                                                {option}
                                            </option>
                                        ))}
                                    </select>
                                    <CaretDown
                                        size={16}
                                        className="pointer-events-none absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-600"
                                    />
                                </div>
                            </div>

                            {/* Phone Number */}
                            <div>
                                <label className="block text-sm font-medium text-gray-900 mb-3">
                                    Phone Number{" "}
                                    <span className="text-red-500">*</span>
                                </label>
                                <div className="relative">
                                    <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                                        <Phone
                                            size={16}
                                            className="text-[#94A3B8]"
                                        />
                                    </div>
                                    <input
                                        type="tel"
                                        value={phoneNumber}
                                        onChange={(e) =>
                                            setPhoneNumber(e.target.value)
                                        }
                                        placeholder="Enter Phone Number for payment of renewal"
                                        className="w-full bg-white border border-gray-200 rounded-lg pl-12 pr-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4500FF] focus:border-transparent transition-all"
                                        required
                                    />
                                </div>
                            </div>

                            {/* Submit Button */}
                            <div className="pt-4 space-y-4">
                                <motion.button
                                    type="submit"
                                    className={`w-full py-4 px-6 rounded-3xl font-medium leading-[100%] -tracking-[1%] transition-all ${
                                        isFormValid
                                            ? "bg-[#4500FF] text-[#FFFFFF] hover:bg-blue-700 cursor-pointer"
                                            : "bg-[#E2E8F0] text-[#94A3B8] cursor-not-allowed"
                                    }`}
                                    disabled={!isFormValid}
                                    whileHover={
                                        isFormValid ? { scale: 1.02 } : {}
                                    }
                                    whileTap={
                                        isFormValid ? { scale: 0.98 } : {}
                                    }
                                >
                                    Continue to payment
                                </motion.button>
                                <motion.button
                                    onClick={onClose}
                                    className="w-full border border-[#F1F5F9] bg-[#FFFFFF] text-[#212121] py-4 px-6 rounded-3xl text-lg font-semibold leading-[100%] -tracking-[1%] transition-colors cursor-pointer"
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                >
                                    Cancel
                                </motion.button>
                            </div>
                        </form>
                    </div>

                    <hr className="mt-6 text-[#E2E8F0]" />
                </motion.div>
            </motion.div>

            <PaymentPopup
                isOpen={isPaymentPopupOpen}
                onClose={handlePaymentPopupClose}
            />
        </>
    );
};

export default RenewPolicyPopup;
