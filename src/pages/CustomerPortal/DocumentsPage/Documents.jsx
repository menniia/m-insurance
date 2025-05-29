import { Files, MagnifyingGlass, Receipt } from "@phosphor-icons/react";
import CustomerPortalHeader from "../CustomerPortalHeader";
import Navigation from "../Navigation";
import CustomerPortalFooter from "../CustomerPortalFooter";

const Documents = () => {
    const documents = [
        {
            id: "1",
            policyNumber: "MM3AGHS1052938",
            customerName: "Donatus Menniia",
            vehicleNumber: "GX-1923-24",
            status: "ACTIVE",
        },
        {
            id: "2",
            policyNumber: "MM3AGHS1052938",
            customerName: "KOJO ADJEI",
            vehicleNumber: "GX-1923-24",
            status: "ACTIVE",
        },
        {
            id: "3",
            policyNumber: "MM3AGHS1052938",
            customerName: "KOJO ADJEI",
            vehicleNumber: "GX-1923-24",
            status: "EXPIRED",
        },
        {
            id: "4",
            policyNumber: "MM3AGHS1052938",
            customerName: "KOJO ADJEI",
            vehicleNumber: "GX-1923-24",
            status: "ACTIVE",
        },
        {
            id: "5",
            policyNumber: "MM3AGHS1052938",
            customerName: "KOJO ADJEI",
            vehicleNumber: "GX-1923-24",
            status: "ACTIVE",
        },
        {
            id: "6",
            policyNumber: "MM3AGHS1052938",
            customerName: "KOJO ADJEI",
            vehicleNumber: "GX-1923-24",
            status: "ACTIVE",
        },
    ];
    return (
        <div className="min-h-screen flex flex-col bg-[#FFFFFF]">
            <CustomerPortalHeader />
            <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-6">
                <Navigation activeTab="documents" />
                <div className="mt-8 p-4 border border-[#F4F4F4] bg-[#FFFFFF] rounded-lg">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="sm:text-lg font-bold leading-[120%] -tracking-[1.5%] text-base">
                            Documents ({documents.length})
                        </h2>
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Search"
                                className="w-40 md:w-66 pl-10 pr-4 py-2 bg-[#F7F7F7] focus:outline-none"
                            />
                            <MagnifyingGlass
                                size={16}
                                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#212121]"
                            />
                        </div>
                    </div>

                    <div className="bg-[#F7F7F7] p-6 rounded-lg border-t-2 border-t-[#212121] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {documents.map((doc) => (
                            <div
                                key={doc.id}
                                className="p-4 border border-[#F7F7F7] bg-white rounded-xl"
                            >
                                <div className="mb-3 flex items-center justify-between py-3 border-b-2 border-b-[#F8F8F8]">
                                    <p className="text-[#94A3B8] font-medium text-xs sm:text-sm leading-[140%] -tracking-[0.5%]">
                                        {doc.policyNumber}
                                    </p>
                                    <p className="font-medium text-[#212121] uppercase text-xs sm:text-sm leading-[140%] -tracking-[0.5%]">
                                        {doc.customerName}
                                    </p>
                                </div>

                                <div className="mb-4 flex items-center justify-between py-[6px]">
                                    <p className="font-medium text-[#212121] text-sm leading-[120%] -tracking-[0.5%]">
                                        Vehicle Number
                                    </p>
                                    <p className="font-extrabold text-sm sm:text-base leading-[140%] tracking-[1%]">
                                        {doc.vehicleNumber}
                                    </p>
                                </div>

                                <div className="mb-4 flex items-center justify-between py-[6px]">
                                    <p className="font-medium text-[#212121] text-sm leading-[120%] tracking-[1%]">
                                        Status
                                    </p>
                                    <span
                                        className={`inline-block px-2 py-2  text-sm sm:text-base rounded-sm ${
                                            doc.status === "ACTIVE"
                                                ? "text-[#064E3B] bg-[#D1FAE5]"
                                                : "text-[#881337] bg-[#FFF1F2]"
                                        } `}
                                    >
                                        {doc.status}
                                    </span>
                                </div>

                                <div className="px-8 py-3 flex justify-center">
                                    <button className="flex items-center gap-2 text-sm sm:text-base text-[#4500FF] font-semibold leading-[100%] -tracking-[1%] cursor-pointer">
                                        Download Receipt
                                        <Receipt size={16} />
                                    </button>
                                </div>

                                <div className="py-3 space-x-3 flex items-center justify-center">
                                    <button className="flex items-center gap-2 text-sm sm:text-base text-[#4500FF] font-semibold leading-[100%] -tracking-[1%] cursor-pointer">
                                        Download Certificate
                                        <Files size={20} />
                                    </button>

                                    <button className="bg-[#4500FF] py-3 px-4 sm:py-3 sm:px-8 rounded-3xl text-sm sm:text-base text-[#FFFFFF] font-semibold leading-[100%] -tracking-[1%] cursor-pointer">
                                        Download Sticker
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </main>
            <CustomerPortalFooter />
        </div>
    );
};

export default Documents;
