import { useState, useEffect } from "react";
import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const PaymentModal = ({ isOpen, onClose }) => {
    const [selectedPaymentMethod, setSelectedPaymentMethod] = useState("");

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
            setSelectedPaymentMethod(""); // Reset selection when popup closes
        }

        return () => {
            document.body.style.overflow = "auto";
        };
    }, [isOpen]);

    const handlePaymentMethodSelect = (method) => {
        setSelectedPaymentMethod(method);
    };

    const handleContinueToPay = () => {
        // Handle payment processing
        console.log("Processing payment with method:", selectedPaymentMethod);
    };

    if (!isOpen) return null;

    return (
        <motion.div
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
        >
            <motion.div
                className="bg-white w-full max-w-[560px] rounded-xl p-10 overflow-hidden max-h-[90vh] overflow-y-auto"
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
                <div className="text-center mb-6">
                    <h2 className="font-medium text-xl leading-tight text-gray-900">
                        Choose payment method
                    </h2>
                </div>

                {/* Payment Methods */}
                <div className="space-y-4">
                    {/* Momo Payment */}
                    <motion.div
                        className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${
                            selectedPaymentMethod === "momo"
                                ? "border-[#4500FF] bg-[#F3E8FF]"
                                : "border-[#F1F5F9] bg-[#FFFFFF] hover:border-gray-300"
                        }`}
                        onClick={() => handlePaymentMethodSelect("momo")}
                    >
                        <div>
                            <div>
                                <div className="w-22 h-12 py-2.5 px-2 mb-6 bg-[#FAFAFA] border border-[#E2E8F0] rounded-lg flex items-center justify-center">
                                    <img
                                        src="/images/hollard.png"
                                        alt="Policy Image"
                                    />
                                </div>
                                <div className="space-y-3">
                                    <h3 className="font-medium text-[#212121]">
                                        Momo Payment
                                    </h3>
                                    <p className="text-sm text-[#475569]">
                                        Pay with mobile money
                                    </p>
                                </div>
                            </div>
                            {selectedPaymentMethod === "momo" && (
                                <motion.div
                                    className="w-6 h-6 bg-[#4500FF] rounded-full flex items-center justify-center"
                                    animate={{ scale: 1 }}
                                >
                                    <div className="w-3.5 h-3.5 bg-[#FAF5FF] rounded-full"></div>
                                </motion.div>
                            )}
                        </div>
                    </motion.div>

                    {/* Card Payment */}
                    <motion.div
                        className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${
                            selectedPaymentMethod === "card"
                                ? "border-[#4500FF] bg-[#F3E8FF]"
                                : "border-[#F1F5F9] bg-[#FFFFFF] hover:border-gray-300"
                        }`}
                        onClick={() => handlePaymentMethodSelect("card")}
                    >
                        <div>
                            <div>
                                <div className="w-22 h-12 py-2.5 px-2 mb-6 bg-[#FAFAFA] border border-[#E2E8F0] rounded-lg flex items-center justify-center">
                                    <img
                                        src="/images/hollard.png"
                                        alt="Policy Image"
                                    />
                                </div>
                                <div className="space-y-3">
                                    <h3 className="font-medium text-gray-900">
                                        Card Payment
                                    </h3>
                                    <p className="text-sm text-gray-600">
                                        Pay with Card
                                    </p>
                                </div>
                            </div>
                            {selectedPaymentMethod === "card" && (
                                <motion.div
                                    className="w-6 h-6 bg-[#4500FF] rounded-full flex items-center justify-center"
                                    animate={{ scale: 1 }}
                                >
                                    <div className="w-3.5 h-3.5 bg-[#FAF5FF] rounded-full"></div>
                                </motion.div>
                            )}
                        </div>
                    </motion.div>

                    <hr className="mt-6 text-[#E2E8F0]" />

                    {/* Privacy Policy */}
                    <div className="mt-6">
                        <p className="text-sm text-[#212121]">
                            By proceeding, you agree to our privacy policy
                        </p>
                    </div>

                    {/* Continue to Pay Button */}
                    <AnimatePresence>
                        {selectedPaymentMethod && (
                            <motion.div
                                className="mt-6"
                                initial={{ opacity: 0, y: 20, height: 0 }}
                                animate={{ opacity: 1, y: 0, height: "auto" }}
                                exit={{ opacity: 0, y: 20, height: 0 }}
                                transition={{
                                    duration: 0.4,
                                    type: "spring",
                                    damping: 25,
                                    stiffness: 300,
                                }}
                            >
                                <motion.button
                                    onClick={handleContinueToPay}
                                    className="w-full bg-[#4500FF] text-[#FFFFFF] py-5 px-8 rounded-3xl leading-[100%] -tracking-[1%] font-semibold cursor-pointer"
                                    whileTap={{ scale: 0.98 }}
                                >
                                    Continue to pay
                                </motion.button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </motion.div>
        </motion.div>
    );
};

export default PaymentModal;
