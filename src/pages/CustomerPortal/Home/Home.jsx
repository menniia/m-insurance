import { Airplane, Boat, CarProfile } from "@phosphor-icons/react";
import CustomerPortalHeader from "../CustomerPortalHeader";
import Navigation from "../Navigation";
import CustomerPortalFooter from "../CustomerPortalFooter";
import EmptyHomeState from "./EmptyHomeState";
import { useState } from "react";
import { Link } from "react-router";
import MotorInsuranceModal from "../../../modals/MotorInsuranceModal";
import GeneralInsuranceFaqModal from "../../../modals/GeneralInsuranceFaqModal";
import ViewPolicyModal from "../../../modals/ViewPolicyModal";

const Home = () => {
    const [isMotorInsuranceOpen, setIsMotorInsuranceOpen] = useState(false);
    const [isGeneralInsuranceFaqModalOpen, SetIsGeneralInsuranceFaqModalOpen] =
        useState(false);
    const [isViewPolicyOpen, setIsViewPolicyOpen] = useState(false);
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

    // Format the date to display weekday, date and year
    const weekday = currentDate.toLocaleString("en-US", { weekday: "long" });
    const day = currentDate.getDate();
    const dayWithSuffix = `${day}${getOrdinalSuffix(day)}`;
    const month = currentDate.toLocaleString("en-US", { month: "long" });
    const year = currentDate.getFullYear();
    const formattedDate = `${weekday} ${dayWithSuffix} ${month}, ${year}`;

    const policies = [
        {
            type: "Motor - Third Party",
            img: "/images/hollard.png",
            vehicleNumber: "GX-1923-24",
            name: "Donatus Menniia",
            policyNumber: "MM3AGHS1052938",
            renewalPremium: "GHS 483.00",
            vehicleModel: "Kia Spectra",
            expiryDate: "12/12/2023",
        },
    ];
    return (
        <>
            <div className="min-h-screen flex flex-col bg-[#FFFFFF]">
                <CustomerPortalHeader />
                <Navigation activeTab="home" />
                <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <div className="mt-8">
                        <div className="flex flex-col gap-4">
                            <div className="flex justify-between items-center">
                                {/* Left side: Name and Date */}
                                <div className="flex flex-col gap-1">
                                    <h1 className="font-bold text-lg sm:text-2xl leading-[120%] -tracking-[1.5%]">
                                        Hello, Donatus
                                    </h1>
                                    <p className="font-medium text-sm sm:text-lg leading-[140%] -tracking-[1.5%]">
                                        {formattedDate}
                                    </p>
                                </div>

                                {/* Right side: Extra text */}
                                <div>
                                    <button
                                        onClick={() =>
                                            SetIsGeneralInsuranceFaqModalOpen(
                                                true
                                            )
                                        }
                                        className="text-[#475569] text-[12px] sm:text-lg font-semibold leading-[100%] tracking-[1.5%] underline underline-offset-2 bg-[#F7F7F7] rounded-sm p-4 cursor-pointer"
                                    >
                                        General Insurance FAQs
                                    </button>
                                </div>
                            </div>

                            <div className="border border-[#F4F4F4] p-4 rounded-lg mt-4">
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

                                        {/* Motor Insurance Button button */}
                                        {policies.length > 0 ? (
                                            <button
                                                onClick={() =>
                                                    setIsMotorInsuranceOpen(
                                                        true
                                                    )
                                                }
                                                className="px-6 py-4 border border-[#212121] rounded-full uppercase font-semibold leading-[100%] tracking-[1%] mt-4 cursor-pointer self-end"
                                            >
                                                View
                                            </button>
                                        ) : (
                                            <Link
                                                to="/get-a-quote"
                                                className="px-6 py-4 border border-[#212121] rounded-full uppercase font-semibold leading-[100%] tracking-[1%] mt-4 cursor-pointer self-end"
                                            >
                                                Get a Quote
                                            </Link>
                                        )}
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

                                {policies.length === 0 ? (
                                    <EmptyHomeState />
                                ) : (
                                    <div className="mt-8 bg-[#F7F7F7] border-t-2 border-t-[#212121] p-6 rounded-lg">
                                        <div className="flex items-center justify-between mb-6">
                                            <h2 className="font-bold sm:text-lg leading-[120%] -tracking-[1.5%]">
                                                General Policies
                                            </h2>
                                            <h3 className="bg-[#FFFFFF] p-2 font-medium text-xs text-[#475569] leading-[100%] tracking-[1.5%]">
                                                MOTOR
                                            </h3>
                                        </div>
                                        {/* <div className="bg-[#FFFFFF] rounded-lg overflow-hidden">
                                            <div className="overflow-x-auto">
                                                <table className="min-w-full divide-y divide-[#F7F7F7]">
                                                    <thead className="bg-[#E4E7EC]">
                                                        <tr>
                                                            <th className="px-6 py-3 text-left text-[12px] text-[#475569] uppercase leading-[100%] tracking-[1.5%]">
                                                                Type
                                                            </th>
                                                            <th className="px-6 py-3 text-left text-[12px] text-[#475569] uppercase leading-[100%] tracking-[1.5%]">
                                                                Insurance
                                                            </th>
                                                            <th className="px-6 py-3 text-left text-[12px] text-[#475569] uppercase leading-[100%] tracking-[1.5%]">
                                                                VEHICLE NUMBER
                                                            </th>
                                                            <th className="px-6 py-3 text-left text-[12px] text-[#475569] uppercase leading-[100%] tracking-[1.5%]">
                                                                NAME
                                                            </th>
                                                            <th className="px-6 py-3 text-left text-[12px] text-[#475569] uppercase leading-[100%] tracking-[1.5%]">
                                                                POLICY NUMBER
                                                            </th>
                                                            <th className="px-6 py-3 text-left text-[12px] text-[#475569] uppercase leading-[100%] tracking-[1.5%]">
                                                                RENEWAL PREMIUM
                                                            </th>
                                                            <th className="px-6 py-3 text-left text-[12px] text-[#475569] uppercase leading-[100%] tracking-[1.5%]">
                                                                VEHICLE MODEL
                                                            </th>
                                                            <th className="px-6 py-3 text-left text-[12px] text-[#475569] uppercase leading-[100%] tracking-[1.5%]">
                                                                EXPIRY DATE
                                                            </th>
                                                            <th className="px-6 py-3 text-left text-[12px] text-[#475569] uppercase leading-[100%] tracking-[1.5%]">
                                                                ACTIONS
                                                            </th>
                                                        </tr>
                                                    </thead>
                                                    <tbody className="bg-[#FFFFFF] divide-y-2 divide-[#F7F7F7]">
                                                        {policies.map(
                                                            (policy, index) => (
                                                                <tr
                                                                    key={index}
                                                                    className="hover:bg-gray-50 transition-colors duration-150"
                                                                >
                                                                    <td className="px-6 py-4 whitespace-nowrap text-[#212121] font-medium leading-[140%] tracking-[1%]">
                                                                        {
                                                                            policy.type
                                                                        }
                                                                    </td>
                                                                    <td className="px-6 py-4">
                                                                        <img
                                                                            src={
                                                                                policy.img
                                                                            }
                                                                            alt="Policy Image"
                                                                            className="border border-[#E2E8F0] rounded-lg bg-[#FAFAFA] object-cover"
                                                                        />
                                                                    </td>
                                                                    <td className="px-6 py-4 whitespace-nowrap text-[#212121] font-medium leading-[140%] tracking-[1%]">
                                                                        {
                                                                            policy.vehicleNumber
                                                                        }
                                                                    </td>
                                                                    <td className="px-6 py-4 whitespace-nowrap text-[#212121] font-medium leading-[140%] tracking-[1%]">
                                                                        {
                                                                            policy.name
                                                                        }
                                                                    </td>
                                                                    <td className="px-6 py-4 whitespace-nowrap text-[#212121] font-medium leading-[140%] tracking-[1%]">
                                                                        {
                                                                            policy.policyNumber
                                                                        }
                                                                    </td>
                                                                    <td className="px-6 py-4 whitespace-nowrap text-[#212121] font-medium leading-[140%] tracking-[1%]">
                                                                        {
                                                                            policy.renewalPremium
                                                                        }
                                                                    </td>
                                                                    <td className="px-6 py-4 whitespace-nowrap text-[#212121] font-medium leading-[140%] tracking-[1%]">
                                                                        {
                                                                            policy.vehicleModel
                                                                        }
                                                                    </td>
                                                                    <td className="px-6 py-4 whitespace-nowrap text-[#E11D48] font-medium leading-[140%] tracking-[1%]">
                                                                        {
                                                                            policy.expiryDate
                                                                        }
                                                                    </td>
                                                                    <td className="whitespace-nowrap text-[10px] font-semibold text-[#212121]">
                                                                        <button className="px-6 py-3 border border-[#212121] rounded-3xl cursor-pointer leading-[100%] tracking-[1%]">
                                                                            VIEW
                                                                        </button>
                                                                    </td>
                                                                </tr>
                                                            )
                                                        )}
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div> */}

                                        <div className="bg-[#FFFFFF] border-l-2 border-l-[#212121] flex items-center justify-between gap-4 rounded-xl p-6">
                                            {/* insurance cover with image */}
                                            <div className="space-y-2">
                                                <p className="text-[#475569] text-[9px] leading-[100%] tracking-[1.5%]">
                                                    THIRD PARTY
                                                </p>
                                                <div className="w-32 h-16 py-2.5 px-2 bg-[#FAFAFA] border border-[#E2E8F0] rounded-lg flex items-center justify-center">
                                                    <img
                                                        src="/images/hollard.png"
                                                        alt="Policy Provider"
                                                        className="max-h-full"
                                                    />
                                                </div>
                                            </div>

                                            {/* vehicle number */}
                                            <div className="py-4 px-2 space-y-3">
                                                <p className="text-[#212121] font-extrabold leading-[140%] tracking-[1%]">
                                                    GX-1923-24
                                                </p>

                                                <p className="text-[12px] text-[#475569] leading-[100%] tracking-[1.5%]">
                                                    VEHICLE NUMBER
                                                </p>
                                            </div>

                                            {/* name */}
                                            <div className="py-4 px-2 space-y-3">
                                                <p className="text-[#212121] font-extrabold leading-[140%] tracking-[1%]">
                                                    Donatus Menniia
                                                </p>
                                                <p className="text-[12px] text-[#475569] leading-[100%] tracking-[1.5%]">
                                                    NAME
                                                </p>
                                            </div>

                                            {/* policy number */}
                                            <div className="py-4 px-2 space-y-3">
                                                <p className="text-[#212121] font-extrabold leading-[140%] tracking-[1%]">
                                                    MM3AGHS1052938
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
                                                        483.00
                                                    </p>
                                                </div>
                                                <p className="text-[12px] text-[#475569] leading-[100%] tracking-[1.5%]">
                                                    RENEWAL PREMIUM
                                                </p>
                                            </div>

                                            <div className="py-4 px-2 space-y-3">
                                                <p className="text-[#212121] font-extrabold leading-[140%] tracking-[1%]">
                                                    Kia Spectra
                                                </p>
                                                <p className="text-[12px] text-[#475569] leading-[100%] tracking-[1.5%]">
                                                    VEHICLE MODEL
                                                </p>
                                            </div>

                                            <div className="py-4 px-2 space-y-3">
                                                <p className="text-[#E11D48] font-extrabold leading-[140%] tracking-[1%]">
                                                    12/12/2023
                                                </p>
                                                <p className="text-[12px] text-[#475569] leading-[100%] tracking-[1.5%]">
                                                    EXPIRY DATE
                                                </p>
                                            </div>

                                            <button
                                                onClick={() =>
                                                    setIsViewPolicyOpen(true)
                                                }
                                                className="px-3 py-2 border-2 border-[#212121] rounded-3xl text-xs cursor-pointer font-semibold leading-[100%] tracking-[1%]"
                                            >
                                                VIEW
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </main>
                <CustomerPortalFooter />
            </div>

            <ViewPolicyModal
                isOpen={isViewPolicyOpen}
                onClose={() => setIsViewPolicyOpen(false)}
            />

            <GeneralInsuranceFaqModal
                isOpen={isGeneralInsuranceFaqModalOpen}
                onClose={() => SetIsGeneralInsuranceFaqModalOpen(false)}
            />

            <MotorInsuranceModal
                isOpen={isMotorInsuranceOpen}
                onClose={() => setIsMotorInsuranceOpen(false)}
            />
        </>
    );
};

export default Home;
