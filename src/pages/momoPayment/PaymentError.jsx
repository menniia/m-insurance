import { useLocation } from "react-router";

const PaymentError = () => {
    const location = useLocation();
    const { network, phoneNumber, name, amount } = location.state || {};
    return (
        <div className="min-h-screen bg-[#FBFDFE] py-10 px-4 sm:px-6 lg:px-8 xl:px-16">
            <div className="max-w-screen-lg mx-auto">
                {/* Header */}
                <header className="grid grid-rows-2 gap-2">
                    <h3 className="text-2xl sm:text-3xl font-bold text-center tracking-[-0.36px] leading-[28.8px] whitespace-nowrap">
                        Momo Payment
                    </h3>
                    <p className="text-xs sm:text-sm font-medium text-center tracking-[-0.12px] leading-[16.8px]">
                        Payment
                    </p>
                </header>

                {/* Container */}
                <div className="bg-white text-center rounded-2xl border border-[#F5F5F3] shadow-lg p-6 md:p-8">
                    <span className="text-[#ADB9C8] text-sm p-2 rounded-sm bg-[#FAFAFA]">
                        Policy Renewal
                    </span>

                    <section className="text-center mt-4 mb-4">
                        <h2 className="text-xl sm:text-2xl font-semibold text-[#9f1239] mb-4">Payment Failed</h2>
                        <div className="flex justify-center items-center mb-6">
                            <div className="flex justify-center -mt-5 sm:-mt-8 md:-mt-3">
                                <img
                                    src="./images/XCircle.svg"
                                    alt="Check Circle"
                                    className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48"
                                />
                            </div>
                        </div>

                        <div className="mx-auto  py-4 px-6 sm:px-8 md:px-10 rounded-sm w-full sm:w-[391px]">
                            <p className="text-xl sm:text-2xl font-bold leading-5 mb-4">{amount}</p>
                                <span className="font-medium text-sm sm:text-base leading-[14px] text-[#64748B]">Please click and try again</span>
                            
                            
                            
                        </div>
                    </section>

                    <div className="text-center mt-6">
                        <button className="px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base font-semibold bg-[#4500FF] text-[#FFFFFF] rounded-full hover:bg-gray-800 cursor-pointer">
                            Try Again
                        </button>
                    </div>
                </div>
            </div>

            <div className="mt-10 text-center text-[#94A3B8] text-sm sm:text-base leading-[14px]">
                <p>
                Powered by &copy; {new Date().getFullYear()} Mojo Payment Limited
                </p>
            </div>
        </div>
    );
};
export default PaymentError;