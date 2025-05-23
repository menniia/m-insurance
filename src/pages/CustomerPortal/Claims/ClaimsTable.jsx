import { CaretDown, CaretUp, CaretUpDown } from "@phosphor-icons/react";
import { useState } from "react";

const ClaimsTable = ({ claims }) => {
    const [sortField, setSortField] = useState("startDate");
    const [sortDirection, setSortDirection] = useState("desc");

    const handleSort = (field) => {
        if (sortField === field) {
            setSortDirection(sortDirection === "asc" ? "desc" : "asc");
        } else {
            setSortField(field);
            setSortDirection("asc");
        }
    };

    const sortedClaims = [...claims].sort((a, b) => {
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

    // const renderSortIcon = (field) => {
    //     if (sortField !== field) return null;
    //     return sortDirection === "asc" ? (
    //         <CaretUpDown size={16} />
    //     ) : (
    //         <CaretDown size={16} />
    //     );
    // };

    const columns = [
        { field: "startDate", label: "Started" },
        { field: "policyNumber", label: "Policy Number" },
        { field: "claimType", label: "Claims type" },
        { field: "customerName", label: "Customer Name" },
        { field: "phoneNumber", label: "Phone Number" },
        { field: "status", label: "Claims Status" },
        { field: "actions", label: "Actions" },
    ];

    return (
        <div className="overflow-x-auto bg-[#F7F7F7] py-6 px-3 rounded-lg border-t-2 border-t-[#212121]">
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
                    {sortedClaims.map((claim) => (
                        <tr
                            key={claim.id}
                            className="hover:bg-gray-50 transition-colors duration-150"
                        >
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-[#212121] leading-[140%]">
                                <div>
                                    {new Date(
                                        claim.startDate
                                    ).toLocaleDateString()}
                                </div>
                                <div className="text-sm text-[#94A3B8]">
                                    {claim.startTime}
                                </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium leading-[140%] text-[#212121]">
                                {claim.policyNumber}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium leading-[140%] text-[#94A3B8]">
                                {claim.claimsType}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium leading-[140%] text-[#212121]">
                                {claim.customerName}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium leading-[140%] text-[#212121]">
                                {claim.phoneNumber}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm leading-[100%]">
                                {getStatusBadge(claim.status)}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-[#212121]">
                                <button className="px-3 py-1 border border-[#212121] rounded-3xl cursor-pointer">
                                    VIEW
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default ClaimsTable;
