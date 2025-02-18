import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router";

const OTPConfirmation = () => {
    const [otp, setOtp] = useState("");
    const [money, setMoney] = useState("");
    const [isFormComplete, setIsFormComplete] = useState(false);
    const [timer, setTimer] = useState(40);
    const [isTimerRunning, setIsTimerRunning] = useState(true);
    const navigate = useNavigate();
    const location = useLocation();
    const { network, phoneNumber, name, amount } = location.state || {}

    useEffect(() => {
        setIsFormComplete(otp.trim() !== "");
    }, [otp]);

    useEffect(() => {
        let interval;
        if (isTimerRunning && timer > 0) {
            interval = setInterval(() => {
                setTimer((prevTimer) => prevTimer - 1);
            }, 1000);
        }
        return () => clearInterval(interval);
    });

    const formatTime = (seconds) => {
        return `${Math.floor(seconds / 60)}:${(seconds % 60)
            .toString()
            .padStart(2, "0")}`;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setOtp("");
        setMoney("");

        if (isFormComplete) {
            navigate("/payment-checkout");
            navigate("/payment-message", {
                state: { network, phoneNumber, name, amount }
            })
        }
    };

    const handleCancel = () => {
        navigate("/");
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

                    <div className="max-w-[494px] mx-auto space-y-6 rounded-2xl mt-4 border border-[#F5F5F3] shadow-lg p-[16px]">
                        {/* Form */}
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* OTP */}
                            <div className="space-y-2">
                                <label
                                    htmlFor="phoneNumber"
                                    className="block text-sm text-left font-medium text-[#212121]"
                                >
                                    Enter OTP sent to {phoneNumber}{" "}
                                    <span className="text-[#F04438]">*</span>
                                </label>
                                <div className="relative">
                                    <div className="absolute right-5 top-1/2 transform -translate-y-1/2">
                                        {isTimerRunning && timer > 0 && (
                                            <span>{formatTime(timer)}</span>
                                        )}
                                    </div>
                                    <input
                                        type="text"
                                        name="otp"
                                        id="otp"
                                        value={otp}
                                        onChange={(e) => setOtp(e.target.value)}
                                        placeholder="Enter OTP"
                                        className="block w-full text-[#212121] text-[16px] pl-12 pr-4 py-3 text-base border border-[#E6EAF2] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 rounded-lg"
                                    />
                                </div>
                            </div>

                            <hr className="text-[#F8F8F8]" />

                            {/* Amount */}
                            <div className="space-y-2">
                                <label
                                    htmlFor="amount"
                                    className="block text-sm text-left font-medium text-[#212121]"
                                >
                                    Amount{" "}
                                    <span className="text-[#F04438]">*</span>
                                </label>
                                <div className="relative">
                                    <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                                        <img
                                            src="./images/Text.svg"
                                            alt="Amount Icon"
                                            className="w-9 h-6 text-[#212121]"
                                        />
                                    </div>
                                    <input
                                        type="number"
                                        name="amount"
                                        id="amount"
                                        value={amount}
                                        onChange={(e) =>
                                            setMoney(e.target.value)
                                        }
                                        placeholder=""
                                        className="block w-full pl-16 pr-4 py-3 text-base border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 rounded-lg"
                                    />
                                </div>
                            </div>

                            {/* Submit and cancel transaction */}
                            <div className="grid grid-rows-2 gap-3">
                                <div className="py-10 px-4">
                                    <button
                                        type="submit"
                                        disabled={!isFormComplete}
                                        className={`w-full text-[#94A3B8] rounded-full py-4 px-14 text-sm font-medium transition-colors leading-[14px] cursor-pointer ${isFormComplete
                                            ? "bg-black hover:bg-gray-800"
                                            : "bg-[#E2E8F0] cursor-not-allowed"
                                            }`}
                                    >
                                        Submit
                                    </button>
                                </div>
                                <div className="py-4 px-6">
                                    <button
                                        type="submit"
                                        onClick={handleCancel}
                                        className="text-[#94A3B8] leading-[21px] font-semibold hover:text-[#4500FF] cursor-pointer"
                                    >
                                        {" "}
                                        Cancel transaction
                                    </button>
                                </div>
                            </div>
                        </form>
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

export default OTPConfirmation;
