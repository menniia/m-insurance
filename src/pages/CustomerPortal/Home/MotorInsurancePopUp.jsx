import { CaretDown, XCircle } from "@phosphor-icons/react";
import { useEffect } from "react";

const MotorInsurancePopUp = ({ isOpen, onClose }) => {
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
        }

        // cleanup to restore scroll when component unmounts or popup closes
        return () => {
            document.body.style.overflow = "auto";
        };
    }, [isOpen]);

    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-[#FFFFFF] w-[560px] rounded-lg">
                {/* Motor Insurance */}
                <div className="bg-[#F8FAFC] py-10 px-6 rounded-lg">
                    <div className="flex items-center justify-between">
                        <h2 className="font-medium text-xl leading-[100%]">
                            Motor Insurance
                        </h2>
                        <button className="cursor-pointer" onClick={onClose}>
                            <XCircle size={24} />
                        </button>
                    </div>
                </div>

                {/* General Policies */}
                <div className="py-4 px-6 mb-20">
                    <div className="py-4">
                        <h3 className="mb-1.5 font-medium text-sm leading-[140%]">
                            Your General Policies{" "}
                            <span className="text-[#E11D48]">*</span>
                        </h3>
                        <div className="relative">
                            <select
                                name="vehicleNumber"
                                id="vehicleNumber"
                                className="w-full bg-white border border-[#E2E8F0] rounded-lg px-4 py-3 pr-10 mb-6 text-sm text-[#212121] focus:outline-none focus:ring-1 focus:ring-[#4500FF] transition-all appearance-none"
                            >
                                <option value="GX-1923-24">GX-1923-24</option>
                            </select>
                            <CaretDown
                                size={16}
                                className="pointer-events-none absolute inset-y-0 right-4 top-4 text-[#343330]"
                            />
                        </div>

                        <p className="text-sm text-[#667085] font-semibold leading-[100%]">
                            Current Expiry Date is <span>12/12/2025</span>
                        </p>
                    </div>
                </div>

                <div className="p-6 mt-20 text-center">
                    <button
                        onClick={onClose}
                        className="border border-[#F8FAFC] py-4 px-8 rounded-sm cursor-pointer"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
};

export default MotorInsurancePopUp;
