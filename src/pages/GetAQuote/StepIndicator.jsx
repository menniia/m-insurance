const StepIndicator = ({ currentStep }) => {
    return (
        <div className="flex items-start gap-3 w-full p-3.5 rounded-xl">
            <div
                className={`flex-shrink-0 flex items-center justify-center w-[26px] h-[26px] rounded-full ${
                    currentStep === 1 ? "bg-[#69e07a]" : "bg-gray-300"
                }`}
            >
                <span className="text-[13px] font-extrabold text-white leading-none">
                    
                </span>
            </div>

            <div className="flex flex-col gap-1.5 flex-1">
                <span className="text-sm font-medium text-[#212121] leading-[14px]">
                    Vehicle Details
                </span>
                <p className="text-xs text-gray-600 leading-tight">
                    Tell us about your vehicle
                </p>
            </div>

            {/* <div
                className={`flex-shrink-0 flex items-center justify-center w-[26px] h-[26px] rounded-full ${
                    currentStep === 2 ? "bg-[#69e07a]" : "bg-gray-300"
                }`}
            >
                <span className="text-[13px] font-extrabold text-white leading-none">
                    2
                </span>
            </div>

            <div className="flex flex-col gap-1.5 flex-1">
                <span className="text-sm font-medium text-[#212121] leading-[14px]">
                    Personal Details
                </span>
                <p className="text-xs text-gray-600 leading-tight">
                    Ready to submit your quote
                </p>
            </div> */}
        </div>
    );
};

export default StepIndicator;
