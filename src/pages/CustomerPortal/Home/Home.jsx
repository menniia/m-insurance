import { Airplane, Boat, CarProfile } from "@phosphor-icons/react";
import CustomerPortalHeader from "../CustomerPortalHeader";
import Navigation from "../Navigation";

const Home = () => {
    const currentDate = new Date();

    // Function to get ordinal suffix for the day
    const getOrdinalSuffix = (n) => {
        if (n > 3 && n < 21) return "th";
        switch (n % 10) {
            case 1:
                return "st";
            case 2:
                return "nd";
            case 3:
                return "rd";
            default:
                return "th";
        }
    };

    // Format the date as: Wednesday 21st May, 2025
    const weekday = currentDate.toLocaleString("en-US", { weekday: "long" });
    const day = currentDate.getDate();
    const dayWithSuffix = `${day}${getOrdinalSuffix(day)}`;
    const month = currentDate.toLocaleString("en-US", { month: "long" });
    const year = currentDate.getFullYear();
    const formattedDate = `${weekday} ${dayWithSuffix} ${month}, ${year}`;

    const policies = [
        {
            type: "MOTOR - THIRD PARTY",
            vehicleNumber: "GX-1923-24",
            name: "Aryee Isaac Charles",
            policyNumber: "MM3AGHS1052938",
            renewalPremium: "GHS 483.00",
            vehicleModel: "Kia Spectra",
            expiryDate: "12/12/2023",
        },
    ];
    return (
        <div className="min-h-screen flex flex-col bg-[#FFFFFF]">
            <CustomerPortalHeader />
            <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-6">
                <Navigation activeTab="home" />

                <div className="mt-8">
                    <div className="flex flex-col gap-4">
                        <div className="flex justify-between items-start">
                            {/* Left side: Name and Date */}
                            <div className="flex flex-col gap-1">
                                <h1 className="font-bold text-2xl leading-[120%] -tracking-[1.5%]">
                                    Hello, Donatus
                                </h1>
                                <p className="font-medium text-lg leading-[140%] -tracking-[1.5%]">
                                    {formattedDate}
                                </p>
                            </div>

                            {/* Right side: Extra text */}
                            <div>
                                <a
                                    href="#"
                                    className="text-[#475569] text-lg font-semibold leading-[100%] tracking-[1.5%] underline underline-offset-2 bg-[#F7F7F7] rounded-sm p-4"
                                >
                                    General Insurance FAQs
                                </a>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
                            {/* Motor Insurance Card */}
                            <div className="bg-[#FFFFFF] p-6 rounded-2xl border border-[#EFEDE9] border-t-2 border-t-[#212121] flex flex-col justify-between h-full">
                                {/* Top content */}
                                <div className="flex flex-col items-start gap-3">
                                    <div className="p-2 bg-[#69E07A1A] rounded-lg">
                                        <div>
                                            <p className="text-[8px] text-[#043752] font-bold leading-[90%] -tracking-[1.5%]">
                                                MOTOR
                                            </p>
                                            <CarProfile
                                                size={32}
                                                className="text-[#69E07A]"
                                            />
                                        </div>
                                    </div>
                                    <h3 className="font-semibold text-[16pt] leading-[140%] tracking-[1%] text-[#475569]">
                                        Motor Insurance
                                    </h3>
                                </div>

                                {/* Bottom-right button */}
                                <button className="px-6 py-4 border border-[#212121] rounded-full font-semibold leading-[100%] tracking-[1%] mt-4 cursor-pointer self-end">
                                    View
                                </button>
                            </div>

                            {/* Travel Insurance */}
                            <div className="bg-[#FFFFFF] p-6 rounded-2xl border border-[#EFEDE9] border-t-2 border-t-[#212121] flex flex-col justify-between h-full">
                                {/* Top content */}
                                <div className="flex flex-col items-start gap-3">
                                    <div className="p-2 bg-[#4500FF1A] rounded-lg">
                                        <div>
                                            <p className="text-[8px] text-[#1C0066] font-bold leading-[90%] -tracking-[1.5%]">
                                                TRAVEL
                                            </p>
                                            <Airplane
                                                size={32}
                                                className="text-[#4500FF]"
                                            />
                                        </div>
                                    </div>
                                    <h3 className="font-semibold text-[16pt] leading-[140%] tracking-[1%] text-[#475569]">
                                        Travel Insurance
                                    </h3>
                                </div>

                                {/* Bottom-right button */}
                                <span className="px-6 py-4 bg-[#E2E8F0] border border-[#F1F5F9] text-[#94A3B8] rounded-full font-semibold leading-[100%] tracking-[1%] mt-4 cursor-not-allowed self-end">
                                    Coming Soon
                                </span>
                            </div>

                            {/* Marine Insurance */}
                            <div className="bg-[#FFFFFF] p-6 rounded-2xl border border-[#EFEDE9] border-t-2 border-t-[#212121] flex flex-col justify-between h-full">
                                {/* Top content */}
                                <div className="flex flex-col items-start gap-3">
                                    <div className="p-2 bg-[#EF8F531A] rounded-lg">
                                        <div>
                                            <p className="text-[8px] text-[#043752] font-bold leading-[90%] -tracking-[1.5%]">
                                                MARINE
                                            </p>
                                            <Boat
                                                size={32}
                                                className="text-[#EF8F53]"
                                            />
                                        </div>
                                    </div>
                                    <h3 className="font-semibold text-[16pt] leading-[140%] tracking-[1%] text-[#475569]">
                                        Marine Insurance
                                    </h3>
                                </div>

                                {/* Bottom-right button */}
                                <span className="px-6 py-4 bg-[#E2E8F0] border border-[#F1F5F9] text-[#94A3B8] rounded-full font-semibold leading-[100%] tracking-[1%] mt-4 cursor-not-allowed self-end">
                                    Coming Soon
                                </span>
                            </div>
                        </div>

                        <div className="mt-8">
                            <h2 className="font-bold text-2xl leading-[120%] -tracking-[1.5%]">
                                General Policies
                            </h2>
                            <div></div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Home;
