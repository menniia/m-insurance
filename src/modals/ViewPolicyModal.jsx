import { useEffect, useState } from "react";

const ViewPolicyModal = ({ isOpen, onClose }) => {
    const [activeTab, setActiveTab] = useState("policy overview");
    const [policyData, setPolicyData] = useState({
        image: "/images/hollard.png",
        vehicleNumber: "GX-1923-24",
        policyHolderName: "Donatus Menniia",
        policyNumber: "MM3AGHS1052938",
        renewalPremium: "483.00",
        vehicleModel: "Kia Spectra",
        expiryDate: "12/12/2023",
    });

    const tabs = ["policy overview", "vehicle details", "coverage"];
    const currentTabIndex = tabs.indexOf(activeTab);

    const goBack = () => {
        if (currentTabIndex > 0) {
            setActiveTab(tabs[currentTabIndex - 1]);
        }
    };

    const goNext = () => {
        if (currentTabIndex < tabs.length - 1) {
            setActiveTab(tabs[currentTabIndex + 1]);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-[#FFFFFF] rounded-xl w-full max-w-[678px] max-h-[593px] overflow-y-auto py-8 px-4">
                <div className="mb-4">
                    <div className="text-center mb-3">
                        <h2 className="font-bold text-2xl leading-[120%] -tracking-[1.5%]">
                            View Policy
                        </h2>
                    </div>
                    <div className="flex items-center justify-between gap-3 py-2 px-3">
                        <button
                            onClick={() => setActiveTab("policy overview")}
                            className={`py-[14px] px-3 w-[200px] text-left font-medium text-sm leading-[100%] -tracking-[-1%] transition-all duration-300 ${
                                activeTab === "policy overview"
                                    ? "bg-[#F1F5F9] rounded-xl text-[#212121]"
                                    : "cursor-pointer text-[#94A3B8]"
                            }`}
                        >
                            Policy Overview
                        </button>
                        <button
                            onClick={() => setActiveTab("vehicle details")}
                            className={`py-[14px] px-3 w-[200px] text-left font-medium text-sm leading-[100%] -tracking-[-1%] transition-all duration-300 ${
                                activeTab === "vehicle details"
                                    ? "bg-[#F1F5F9] rounded-xl text-[#212121]"
                                    : "cursor-pointer text-[#94A3B8]"
                            }`}
                        >
                            Vehicle Details
                        </button>
                        <button
                            onClick={() => setActiveTab("coverage")}
                            className={`py-[14px] px-3 w-[200px] text-left font-medium text-sm leading-[100%] -tracking-[-1%] transition-all duration-300 ${
                                activeTab === "coverage"
                                    ? "bg-[#F1F5F9] rounded-xl text-[#212121]"
                                    : "cursor-pointer text-[#94A3B8]"
                            }`}
                        >
                            Coverage
                        </button>
                    </div>
                </div>
                <div className="border border-[#F4F4F4] p-4 rounded-lg mb-4">
                    {activeTab === "policy overview" && (
                        <div>
                            <div className="bg-[#FAFAFA] py-4 px-3 w-[161px] rounded-sm mb-6">
                                <p className="text-[#475569] text-sm leading-[100%] tracking-[1.5%]">
                                    MOTOR - Third Party
                                </p>
                            </div>
                            <div className="flex items-center gap-2 flex-wrap">
                                <img
                                    src={policyData.image}
                                    alt="Policy Image"
                                    className="bg-[#FAFAFA] p-3 border border-[#E2E8F0] rounded-lg"
                                />

                                {/* vehicle number */}
                                <div className="py-4 px-2 space-y-3">
                                    <p className="text-[#212121] font-extrabold leading-[140%] tracking-[1%]">
                                        {policyData.vehicleNumber}
                                    </p>

                                    <p className="text-[12px] text-[#475569] leading-[100%] tracking-[1.5%]">
                                        VEHICLE NUMBER
                                    </p>
                                </div>

                                {/* name */}
                                <div className="py-4 px-2 space-y-3">
                                    <p className="text-[#212121] font-extrabold leading-[140%] tracking-[1%]">
                                        {policyData.policyHolderName}
                                    </p>
                                    <p className="text-[12px] text-[#475569] leading-[100%] tracking-[1.5%]">
                                        NAME
                                    </p>
                                </div>

                                {/* policy number */}
                                <div className="py-4 px-2 space-y-3">
                                    <p className="text-[#212121] font-extrabold leading-[140%] tracking-[1%]">
                                        {policyData.policyNumber}
                                    </p>
                                    <p className="text-[12px] text-[#475569] leading-[100%] tracking-[1.5%]">
                                        POLICY NUMBER
                                    </p>
                                </div>

                                {/* renewal policy */}
                                <div className="py-4 px-2 space-y-3">
                                    <div className="flex space-x-1">
                                        <span className="font-semibold leading-[140%] tracking-[1%] text-[#212121]">
                                            GHS
                                        </span>{" "}
                                        <p className="text-[#212121] font-extrabold leading-[140%] tracking-[1%]">
                                            {policyData.renewalPremium}
                                        </p>
                                    </div>
                                    <p className="text-[12px] text-[#475569] leading-[100%] tracking-[1.5%]">
                                        RENEWAL PREMIUM
                                    </p>
                                </div>

                                <div className="py-4 px-2 space-y-3">
                                    <p className="text-[#212121] font-extrabold leading-[140%] tracking-[1%]">
                                        {policyData.vehicleModel}
                                    </p>
                                    <p className="text-[12px] text-[#475569] leading-[100%] tracking-[1.5%]">
                                        VEHICLE MODEL
                                    </p>
                                </div>

                                <div className="py-4 px-2 space-y-3">
                                    <p className="text-[#E11D48] font-extrabold leading-[140%] tracking-[1%]">
                                        {policyData.expiryDate}
                                    </p>
                                    <p className="text-[12px] text-[#475569] leading-[100%] tracking-[1.5%]">
                                        EXPIRY DATE
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === "vehicle details" && (
                        <div>
                            <div className="bg-[#FAFAFA] py-4 px-3 w-[124px] rounded-sm mb-6">
                                <p className="text-[#475569] text-sm leading-[100%] tracking-[1.5%]">
                                    Vehicle Details
                                </p>
                            </div>
                        </div>
                    )}
                </div>
                <div className="flex items-center gap-2.5 justify-center mb-4">
                    {/* Back Button */}
                    <button
                        onClick={goBack}
                        disabled={currentTabIndex === 0}
                        aria-disabled={currentTabIndex === 0}
                        className={`w-full py-5 px-8 rounded-3xl font-semibold leading-[100%] -tracking-[1%] border transition-all duration-200
            ${
                currentTabIndex === 0
                    ? "border-[#E2E8F0] text-[#94A3B8] cursor-not-allowed"
                    : "border-[#212121] text-[#212121] cursor-pointer"
            }`}
                    >
                        Back
                    </button>

                    {/* Next Button */}
                    <button
                        onClick={goNext}
                        disabled={currentTabIndex === tabs.length - 1}
                        aria-disabled={currentTabIndex === tabs.length - 1}
                        className={`w-full py-5 px-8 rounded-3xl font-semibold leading-[100%] -tracking-[1%] border transition-all duration-200
            ${
                currentTabIndex === tabs.length - 1
                    ? "border-[#E2E8F0] text-[#94A3B8] cursor-not-allowed"
                    : "border-[#212121] text-[#212121] cursor-pointer"
            }`}
                    >
                        Next
                    </button>
                </div>

                <div className="text-center">
                    <button
                        onClick={onClose}
                        className="border border-[#F1F5F9] w-full py-5 px-8 rounded-3xl font-semibold leading-[100%] -tracking-[1%] hover:shadow-sm cursor-pointer"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ViewPolicyModal;
