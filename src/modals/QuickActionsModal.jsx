import {
    BookOpenText,
    Certificate,
    HandCoins,
    Repeat,
    XCircle,
} from "@phosphor-icons/react";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import ClaimsModal from "./ClaimsModal";

const QuickActionsModal = ({ isOpen, onClose }) => {
    const [isClaimsModalOpen, setIsClaimsOpen] = useState(false);
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
        }

        // Cleanup to restore scroll when component unmounts or popup closes
        return () => {
            document.body.style.overflow = "auto";
        };
    }, [isOpen]);

    if (!isOpen) return null;
    return (
        <>
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                <div className="bg-[#FFFFFF] rounded-xl w-full max-w-[560px] max-h-[650px] overflow-y-auto">
                    <div className="mb-8">
                        <div className="flex justify-between items-center px-6 py-10 bg-[#F8FAFC]">
                            <h2 className="font-medium text-lg leading-[100%] tracking-[1%]">
                                Quick Actions
                            </h2>
                            <button
                                onClick={onClose}
                                className="cursor-pointer"
                            >
                                <XCircle size={24} />
                            </button>
                        </div>
                    </div>
                    <div className="p-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <Link
                                to="/renew-policy"
                                className="flex items-center justify-between py-3 px-4 bg-[#EEF2FF] border border-[#EFEDE9] rounded-xl"
                            >
                                <span className="font-bold text-sm leading-[100%] tracking-[0.5%] text-[#043752]">
                                    RENEW POLICY
                                </span>
                                <div>
                                    <Repeat
                                        size={48}
                                        className="text-[#4500FF]"
                                    />
                                </div>
                            </Link>

                            <button
                                onClick={() => setIsClaimsOpen(true)}
                                className="flex items-center justify-between py-3 px-4 bg-[#FFF7ED] border border-[#EFEDE9] rounded-xl cursor-pointer"
                            >
                                <span className="font-bold text-sm leading-[100%] tracking-[0.5%] text-[#043752]">
                                    MAKE A CLAIM
                                </span>
                                <div>
                                    <HandCoins
                                        size={48}
                                        className="text-[#EF8F53]"
                                    />
                                </div>
                            </button>

                            <Link
                                to="/customer-portal/payments-center"
                                className="flex items-center justify-between py-3 px-4 bg-[#F7F7F7] border border-[#EFEDE9] rounded-xl"
                            >
                                <span className="font-bold text-sm leading-[100%] tracking-[0.5%] text-[#043752]">
                                    PAYMENT HISTORY
                                </span>
                                <div>
                                    <BookOpenText
                                        size={48}
                                        className="text-[#212121]"
                                    />
                                </div>
                            </Link>

                            <Link
                                to="/customer-portal/documents"
                                className="flex items-center justify-between py-3 px-4 bg-[#EEF2FF] border border-[#EFEDE9] rounded-xl"
                            >
                                <span className="font-bold text-sm leading-[100%] tracking-[0.5%] text-[#043752]">
                                    CERTIFICATE OF INSURANCE
                                </span>
                                <div>
                                    <Certificate
                                        size={48}
                                        className="text-[#4EABD3]"
                                    />
                                </div>
                            </Link>

                            {/* Get a Quote */}
                            <Link
                                to="/get-a-quote"
                                className="bg-[#F1F5F9] py-6 px-10 text-center rounded-sm"
                            >
                                <p className="text-[#4500FF]">Get a Quote</p>
                            </Link>

                            {/* Check your policy */}
                            <Link
                                to="/check-policy"
                                className="flex items-center justify-center gap-2 bg-[#F1F5F9] py-6 px-10 rounded-sm"
                            >
                                <BookOpenText
                                    size={16}
                                    className="text-[#4500FF]"
                                />
                                <p className="text-[#4500FF]">
                                    Check your policy
                                </p>
                            </Link>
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

            <ClaimsModal
                isOpen={isClaimsModalOpen}
                onClose={() => setIsClaimsOpen(false)}
            />
        </>
    );
};

export default QuickActionsModal;
