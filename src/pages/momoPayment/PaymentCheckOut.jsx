import { useEffect, useState } from "react";
import { useNavigate } from "react-router";

const PaymentCheckOut = () => {
    const navigate = useNavigate();
    const [showLoadingImage, setShowLoadingImage] = useState(true);

    useEffect(() => {
        setTimeout(() => {
            setShowLoadingImage(false);
        }, 3000);
    }, []);

    const handleSubmit = (e) => {
        navigate("/payment-message");
    };

    return (
        <div className="min-height-screen bg-[#FBFDFE] py-10 px-4 sm:px-6 lg:px[150px]">
            <div className="max-w-[1140px] mx-auto">
                {/* Header */}
                <header className="grid grid-rows-2 gap-2">
                    <h3 className="text-2xl font-bold text-center tracking-[-0.36px] leading-[28.8px] whitespace-nowrap">
                        Momo Payment
                    </h3>
                    <p className="text-xs font-medium text-center tracking-[-0.12px] leading-[16.8px]">
                        Payment
                    </p>
                </header>

                {/* Container */}
                <div className="bg-white text-center rounded-2xl border border-[#F5F5F3] shadow-lg p-6 md:p-8">
                    <span className="text-[#ADB9C8] text-sm p-2 rounded-sm bg-[#FAFAFA]">
                        Policy Renewal
                    </span>

                    <div className="grid grid-rows-3 mt-4">
                        <div className="flex justify-center py-3 pr-3 pl-[14px]">
                            <img
                                src="./images/DeviceMobile.svg"
                                alt=""
                                className="w-16 h-16 bg-[#F7F7F7] rounded-lg"
                            />
                        </div>
                        <div>
                            <p className="text-[14px] font-bold leading-[28.8px] md:text-2xl">
                                Check your phone for prompt to complete payment
                            </p>
                        </div>
                        <div className="flex items-center justify-center">
                            {showLoadingImage ? (
                                <img
                                    src="./images/loading.svg"
                                    alt=""
                                    className="w-13 h-23"
                                />
                            ) : (
                                <button
                                    type="submit"
                                    onClick={handleSubmit}
                                    className="bg-[#212121] text-white py-2 px-6 rounded-3xl md:py-5 md:px-14 cursor-pointer hover:bg-[#414040]"
                                >
                                    Confirm Payment
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </div>
            <div className="mt-10 text-center text-[#94A3B8] text-sm leading-[14px]">
                <p>
                    Powered by &copy; {new Date().getFullYear()} Cross-Switch
                    Ghana
                </p>
            </div>
        </div>
    );
};

export default PaymentCheckOut;
