import CustomerPortalFooter from "../CustomerPortalFooter";
import CustomerPortalHeader from "../CustomerPortalHeader";
import Navigation from "../Navigation";
import { useState } from "react";
import { CaretUpDown } from "@phosphor-icons/react";

const PaymentsCenter = () => {
    const [sortField, setSortField] = useState(
        "vehicleNumber",
        "transactionDate"
    );
    const [sortDirection, setSortDirection] = useState("desc");

    const handleSort = (field) => {
        if (sortField === field) {
            setSortDirection(sortDirection === "asc" ? "desc" : "asc");
        } else {
            setSortField(field);
            setSortDirection("asc");
        }
    };

    const upcomingPayments = [
        {
            id: 1,
            vehicleNumber: "GX-1923-24",
            policyNumber: "MM3AGHS1052938",
            renewalPremium: "GHS 483.00",
            vehicleModel: "Kia Spectra",
            customerName: "Donatus Menniia",
            expiryDate: "Dec 12, 2023",
        },
    ];

    const sortedUpcomingPayments = [...upcomingPayments].sort((a, b) => {
        if (a[sortField] < b[sortField])
            return sortDirection === "asc" ? -1 : 1;
        if (a[sortField] > b[sortField])
            return sortDirection === "asc" ? 1 : -1;
        return 0;
    });

    const paymentHistory = [
        {
            id: 1,
            transactionDate: "Sep 12, 2053",
            transactionTime: "8:02 PM",
            customerName: "Donatus Menniia",
            claimsType: "Renewal",
            policyNumber: "MM3AGHS1052938",
            email: "frederick.martey@mojo-pay.com",
            status: "PAID",
        },
    ];

    const sortedPaymentHistory = [...paymentHistory].sort((a, b) => {
        if (a[sortField] < b[sortField])
            return sortDirection === "asc" ? -1 : 1;
        if (a[sortField] > b[sortField])
            return sortDirection === "asc" ? 1 : -1;
        return 0;
    });

    const getStatusBadge = (status) => {
        switch (status) {
            case "APPROVED":
                return (
                    <span className="px-3 py-1 text-xs rounded-full bg-[#2DD4BF] text-[#FFFFFF]">
                        Approved
                    </span>
                );
            case "PAID":
                return (
                    <span className="px-3 py-1 text-xs rounded-full bg-[#34D399] text-[#FFFFFF]">
                        Paid
                    </span>
                );
            case "PENDING":
                return (
                    <span className="px-3 py-1 text-xs rounded-full bg-[#EAB308] text-[#FFFFFF]">
                        Pending
                    </span>
                );
            case "REJECTED":
                return (
                    <span className="px-3 py-1 text-xs rounded-full bg-[#DC2626] text-[#FFFFFF]">
                        Rejected
                    </span>
                );
            case "DRAFTS":
                return (
                    <span className="px-3 py-1 text-xs rounded-full bg-[#DC2626] text-[#FFFFFF]">
                        Drafts
                    </span>
                );
            default:
                return null;
        }
    };

    const columns = [
        { field: "vehicleNumber", label: "Vehicle Number" },
        { field: "policyNumber", label: "Policy Number" },
        { field: "renewalPremium", label: "Renewal Premium" },
        { field: "vehicleModel", label: "Vehicle Model" },
        { field: "customerName", label: "Customer Name" },
        { field: "expiryDate", label: "Expiry Date" },
        { field: "actions", label: "Actions" },
    ];

    const paymentHistoryColumns = [
        { field: "transactionDate", label: "Transaction Date" },
        { field: "customerName", label: "Customer Name" },
        { field: "claimsType", label: "Type" },
        { field: "policyNumber", label: "Policy Number" },
        { field: "email", label: "Email" },
        { field: "status", label: "Status" },
        { field: "actions", label: "Actions" },
    ];

    return (
        <div className="min-h-screen flex flex-col bg-[#FFFFFF]">
            <CustomerPortalHeader />

            <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-6">
                <Navigation activeTab="payments" />
                {/* Payments */}
                <div className="border border-[#F4F4F4] mt-8 p-4 rounded-lg">
                    <div className="flex justify-between items-center mb-6 pt-2 pb-2">
                        <p className="text-[#212121] text-lg leading-[120%] -tracking-[1.5%] font-bold">
                            Payments
                        </p>
                        <p className="text-[#94A3B8] text-sm p-2 bg-[#FAFAFA] rounded-sm leading-[100%] tracking-[1.5%]">
                            BILLING SUMMARY
                        </p>
                    </div>
                    <div className="bg-[#F7F7F7] overflow-x-auto border-t-2 border-t-[#212121] p-6 rounded-lg">
                        <p className="font-medium leading-[140%] tracking-[1.5%] mb-4">
                            Next/Upcoming payments
                        </p>
                        {/* <div className="bg-[#FFFFFF] border-l-2 border-l-[#212121] flex items-center justify-between gap-4 rounded-xl p-4">
                            
                            <div className="py-4 px-2 space-y-3">
                                <p className="text-[#212121] font-extrabold text-sm leading-[140%] tracking-[1%]">
                                    MM3AGHS1052938
                                </p>
                                <p className="text-[12px] text-[#475569] leading-[100%] tracking-[1.5%]">
                                    POLICY NUMBER
                                </p>
                            </div>

                         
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
                                    POLICY NUMBER
                                </p>
                            </div>

                            
                            <div className="py-4 px-2 space-y-3">
                                <p className="text-[#212121] font-extrabold text-sm leading-[140%] tracking-[1%]">
                                    12/12/2023
                                </p>
                                <p className="text-[12px] text-[#475569] leading-[100%] tracking-[1.5%]">
                                    DATE
                                </p>
                            </div>

                            
                            <div className="py-4 px-2 space-y-3">
                                <p className="text-[#212121] font-extrabold text-sm leading-[140%] tracking-[1%]">
                                    Kia Spectra
                                </p>
                                <p className="text-[12px] text-[#475569] leading-[100%] tracking-[1.5%]">
                                    VEHICLE MODEL
                                </p>
                            </div>

                            
                            <div className="py-4 px-2 space-y-3">
                                <p className="text-[#E11D48] font-extrabold text-sm leading-[140%] tracking-[1%]">
                                    12/12/2023
                                </p>
                                <p className="text-[12px] text-[#475569] leading-[100%] tracking-[1.5%]">
                                    EXPIRY DATE
                                </p>
                            </div>

                            
                            <button className="bg-[#4500FF] rounded-3xl py-4 px-6 text-[#FFFFFF] leading-[100%] tracking-[1%] font-semibold text-sm cursor-pointer">
                                RENEW
                            </button>
                        </div> */}

                        <table className="min-w-full divide-y-2 divide-[#F7F7F7]">
                            <thead className="bg-[#E4E7EC]">
                                <tr>
                                    {columns.map((column) => (
                                        <th
                                            key={column.field}
                                            scope="col"
                                            className="px-6 py-3 text-left text-xs font-medium text-[#212121] uppercase tracking-wider cursor-pointer"
                                            onClick={() =>
                                                column.field !== "actions" &&
                                                handleSort(column.field)
                                            }
                                        >
                                            <div className="flex items-center space-x-1">
                                                <span>{column.label}</span>
                                                {/* {column.field !== "actions" &&
                                        renderSortIcon(column.field)} */}
                                                <CaretUpDown size={16} />
                                            </div>
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody className="bg-[#FFFFFF] divide-y-2 divide-[#F7F7F7]">
                                {sortedUpcomingPayments.map(
                                    (upcomingPayment) => (
                                        <tr
                                            key={upcomingPayment.id}
                                            className="hover:bg-gray-50 transition-colors duration-150"
                                        >
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-[#212121] leading-[140%] -tracking-[0.5%]">
                                                {upcomingPayment.vehicleNumber}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium leading-[140%] text-[#212121] -tracking-[0.5%]">
                                                {upcomingPayment.policyNumber}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium leading-[140%] text-[#212121] -tracking-[0.5%]">
                                                {upcomingPayment.renewalPremium}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium leading-[140%] text-[#94A3B8] -tracking-[0.5%]">
                                                {upcomingPayment.vehicleModel}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium leading-[140%] text-[#212121] -tracking-[0.5%]">
                                                {upcomingPayment.customerName}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium leading-[140%] text-[#BE123C]">
                                                {upcomingPayment.expiryDate}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-[#FFFFFF]">
                                                <button className="px-3 py-2 bg-[#4500FF] rounded-3xl leading-[100%] tracking-[1%] cursor-pointer">
                                                    RENEW
                                                </button>
                                            </td>
                                        </tr>
                                    )
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Payments History */}
                    <div className="mt-10">
                        <p className="font-bold leading-[120%] -tracking-[1.5%] text-[#212121] mb-6">
                            Payments History
                        </p>
                        <div className="bg-[#F7F7F7] overflow-x-auto p-6 border-t-2 border-t-[#212121] rounded-lg">
                            <table className="min-w-full divide-y-2 divide-[#F7F7F7]">
                                <thead className="bg-[#E4E7EC]">
                                    <tr>
                                        {paymentHistoryColumns.map((column) => (
                                            <th
                                                key={column.field}
                                                scope="col"
                                                className="px-6 py-3 text-left text-xs font-medium text-[#212121] uppercase tracking-wider cursor-pointer"
                                                onClick={() =>
                                                    column.field !==
                                                        "actions" &&
                                                    handleSort(column.field)
                                                }
                                            >
                                                <div className="flex items-center space-x-1">
                                                    <span>{column.label}</span>
                                                    {/* {column.field !== "actions" &&
                                        renderSortIcon(column.field)} */}
                                                    <CaretUpDown size={16} />
                                                </div>
                                            </th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody className="bg-[#FFFFFF] divide-y-2 divide-[#F7F7F7]">
                                    {sortedPaymentHistory.map(
                                        (paymentHistory) => (
                                            <tr
                                                key={paymentHistory.id}
                                                className="hover:bg-gray-50 transition-colors duration-150"
                                            >
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-[#212121] leading-[140%]">
                                                    <div>
                                                        {
                                                            paymentHistory.transactionDate
                                                        }
                                                    </div>
                                                    <div className="text-sm text-[#94A3B8]">
                                                        {
                                                            paymentHistory.transactionTime
                                                        }
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium leading-[140%] text-[#212121]">
                                                    {
                                                        paymentHistory.customerName
                                                    }
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium leading-[140%]">
                                                    {paymentHistory.claimsType}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium leading-[140%] text-[#212121]">
                                                    {
                                                        paymentHistory.policyNumber
                                                    }
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium leading-[140%] text-[#94A3B8]">
                                                    {paymentHistory.email}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm leading-[100%]">
                                                    {getStatusBadge(
                                                        paymentHistory.status
                                                    )}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-[#212121]">
                                                    <button className="px-3 py-1 border border-[#212121] rounded-3xl cursor-pointer">
                                                        VIEW
                                                    </button>
                                                </td>
                                            </tr>
                                        )
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </main>
            <CustomerPortalFooter />
        </div>
    );
};

export default PaymentsCenter;
