import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const PaymentModal = ({ isOpen, onClose }) => {
    const [selectedPaymentMethod, setSelectedPaymentMethod] = useState("");
    const modalRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (modalRef.current && !modalRef.current.contains(e.target)) {
                onClose();
            }
        };

        if (isOpen) {
            document.body.style.overflow = "hidden";
            document.addEventListener("mousedown", handleClickOutside);
        } else {
            document.body.style.overflow = "auto";
            setSelectedPaymentMethod("");
        }

        return () => {
            document.body.style.overflow = "auto";
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [isOpen, onClose]);

    const handlePaymentMethodSelect = (method) => {
        setSelectedPaymentMethod(method);
    };

    const handleContinueToPay = () => {
        console.log("Processing payment with method:", selectedPaymentMethod);
    };

    if (!isOpen) return null;

    const paymentOptions = [
        {
            id: "momo",
            title: "Momo Payment",
            description: "Pay with mobile money",
        },
        {
            id: "card",
            title: "Card Payment",
            description: "Pay with Card",
        },
    ];

    return (
        <motion.div
            className="fixed inset-0 bg-black/20 flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
        >
            <motion.div
                ref={modalRef}
                className="bg-white w-full max-w-[560px] rounded-xl p-10 max-h-[90vh] overflow-y-auto"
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

                {/* Payment Options */}
                <div className="space-y-4">
                    {paymentOptions.map((option) => {
                        const isSelected = selectedPaymentMethod === option.id;
                        return (
                            <motion.div
                                key={option.id}
                                className={`flex items-start gap-4 border-2 rounded-lg px-3 pt-6 pb-[14px] cursor-pointer transition-all ${
                                    isSelected
                                        ? "border-[#4500FF] bg-[#F3E8FF]"
                                        : "border-[#F1F5F9] bg-white hover:border-gray-300"
                                }`}
                                onClick={() =>
                                    handlePaymentMethodSelect(option.id)
                                }
                                whileTap={{ scale: 0.98 }}
                            >
                                {/* Content */}
                                <div>
                                    <div className="w-22 h-12 py-2.5 px-2 mb-6 bg-[#FAFAFA] border border-[#E2E8F0] rounded-lg flex items-center justify-center">
                                        <img
                                            src="/images/hollard.png"
                                            alt="Policy Provider"
                                            className="max-h-full"
                                        />
                                    </div>
                                    <div className="flex items-center gap-3">
                                        {/* Selection Indicator */}
                                        <motion.div
                                            className={`w-6 h-6 rounded-full flex items-center justify-center ${
                                                isSelected
                                                    ? "bg-[#4500FF]"
                                                    : "bg-gray-200"
                                            }`}
                                            animate={{ scale: 1 }}
                                        >
                                            <div
                                                className={`w-3.5 h-3.5 rounded-full ${
                                                    isSelected
                                                        ? "bg-[#FAF5FF]"
                                                        : "bg-transparent"
                                                }`}
                                            ></div>
                                        </motion.div>
                                        <div>
                                            <h3 className="font-medium text-[#212121] mb-2">
                                                {option.title}
                                            </h3>
                                            <p className="text-sm text-[#475569]">
                                                {option.description}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}

                    <hr className="mt-6 text-[#E2E8F0]" />

                    {/* Privacy Policy */}
                    <div className="mt-6">
                        <p className="text-sm text-[#212121]">
                            By proceeding, you agree to our privacy policy
                        </p>
                    </div>

                    {/* Continue Button */}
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
                                    className="w-full bg-[#4500FF] text-white py-5 px-8 rounded-3xl leading-[100%] font-semibold tracking-wide cursor-pointer"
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
