import { XCircle } from "@phosphor-icons/react";
import { useEffect } from "react";

const GeneralInsuranceFaqModal = ({ isOpen, onClose }) => {
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = " auto";
        }

        // cleanup
        return () => {
            document.body.style.overflow = "auto";
        };
    }, [isOpen]);

    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-[#FFFFFF] rounded-lg w-full max-w-[633px] max-h-[767px] overflow-y-auto">
                <div className="mb-10">
                    <div className="flex items-center justify-between py-3 px-10 bg-[#F2F2F2]">
                        <h2 className="font-semibold text-[20px] leading-[100%] tracking-[1.5%]">
                            General Insurance FAQs
                        </h2>
                        <button onClick={onClose} className="cursor-pointer">
                            <XCircle size={32} className="text-[#343330]" />
                        </button>
                    </div>
                </div>

                <div className="pl-10 pr-10 pb-40">
                    <div className="bg-[#F7F7F7] px-10 py-6">
                        <h3 className="text-center font-semibold text-[20px] leading-[100%] tracking-[1.5%] mb-6">
                            FAQs
                        </h3>
                        <div className="space-y-6">
                            <div>
                                <h4 className="mb-2 font-semibold text-sm text-[#212121] leading-[140%] tracking-[1.5%]">
                                    First Question
                                </h4>
                                <ul className="list-inside list-disc font-medium text-sm text-[#475569] leading-[165%] tracking-[1.5%]">
                                    <li>Answer</li>
                                    <li>Answer</li>
                                </ul>
                            </div>

                            <div>
                                <h4 className="mb-2 font-semibold text-sm text-[#212121] leading-[140%] tracking-[1.5%]">
                                    Second Question
                                </h4>
                                <ul className="list-inside list-disc font-medium text-sm text-[#475569] leading-[165%] tracking-[1.5%]">
                                    <li>Answer</li>
                                    <li>Answer</li>
                                </ul>
                            </div>

                            <div>
                                <h4 className="mb-2 font-semibold text-sm text-[#212121] leading-[140%] tracking-[1.5%]">
                                    Third Question
                                </h4>
                                <ul className="list-inside list-disc font-medium text-sm text-[#475569] leading-[165%] tracking-[1.5%]">
                                    <li>Answer</li>
                                    <li>Answer</li>
                                </ul>
                            </div>

                            <div>
                                <h4 className="mb-2 font-semibold text-sm text-[#212121] leading-[140%] tracking-[1.5%]">
                                    Fourth Question
                                </h4>
                                <ul className="list-inside list-disc font-medium text-sm text-[#475569] leading-[165%] tracking-[1.5%]">
                                    <li>Answer</li>
                                    <li>Answer</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GeneralInsuranceFaqModal;
