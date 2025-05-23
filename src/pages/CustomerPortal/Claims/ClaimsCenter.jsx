import { useState } from "react";
import CustomerPortalHeader from "../CustomerPortalHeader";
import Navigation from "../Navigation";
import StatusCard from "./StatusCard";
import ClaimsTable from "./ClaimsTable";
import EmptyState from "./EmptyState";
import CustomerPortalFooter from "../CustomerPortalFooter";

const ClaimsCenter = () => {
    const [claims, setClaims] = useState([
        {
            id: 1,
            startDate: "2024-12-01",
            startTime: "10:00 AM",
            policyNumber: "PN123456",
            claimsType: "Auto",
            customerName: "John Doe",
            phoneNumber: "1234567890",
            status: "APPROVED",
        },
        {
            id: 2,
            startDate: "2025-1-21",
            startTime: "10:00 AM",
            policyNumber: "PN789123",
            claimsType: "Vehicle",
            customerName: "Jane Doe",
            phoneNumber: "7394759672",
            status: "PAID",
        },
    ]);
    const [filterStatus, setFilterStatus] = useState("ALL");

    // calculate status counts
    const statusCounts = {
        APPROVED: claims.filter((claim) => claim.status === "APPROVED").length,
        PAID: claims.filter((claim) => claim.status === "PAID").length,
        PENDING: claims.filter((claim) => claim.status === "PENDING").length,
        REJECTED: claims.filter((claim) => claim.status === "REJECTED").length,
        DRAFTS: claims.filter((claim) => claim.status === "DRAFTS").length,
    };

    const filteredClaims =
        filterStatus === "ALL"
            ? claims
            : claims.filter((claim) => claim.status === filterStatus);

    const handleStatusFilter = (status) => {
        setFilterStatus(status);
    };

    return (
        <div className="min-h-screen flex flex-col bg-[#FFFFFF]">
            <CustomerPortalHeader />

            <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-6">
                <Navigation activeTab="claims" />
                <div className="border border-[#F4F4F4] p-6 mt-8 rounded-lg">
                    <div className="mt-4">
                        <StatusCard
                            counts={statusCounts}
                            onStatusClick={handleStatusFilter}
                            activeStatus={filterStatus}
                        />
                    </div>
                    <div className="mt-8">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="font-bold text-lg leading-[120%] -tracking-[1.5%] text-[#212121]">
                                View All Claims
                            </h2>
                            <div className="font-medium text-xs leading-[100%] tracking-[1.5%] text-[#475569]">
                                STATUS: {filterStatus}
                            </div>
                        </div>

                        {filteredClaims.length > 0 ? (
                            <ClaimsTable claims={filteredClaims} />
                        ) : (
                            <EmptyState />
                        )}
                    </div>
                </div>
            </main>
            <CustomerPortalFooter />
        </div>
    );
};

export default ClaimsCenter;
