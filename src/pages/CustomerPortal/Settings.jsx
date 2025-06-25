import { useState } from "react";
import CustomerPortalHeader from "./CustomerPortalHeader";
import { SignOut } from "@phosphor-icons/react";

const Settings = () => {
    const [activeTab, setActiveTab] = useState("profile");
    const [formData, setFormData] = useState({
        firstName: "Donatus",
        lastName: "Menniia",
        phoneNumber: "020 123 4567",
        email: "mennia17@gmail.com",
        password: "*********",
    });

    const handleInputChange = (field, value) => {
        setFormData((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    const handleUpdate = () => {
        console.log("updating profile...", formData);
    };

    const handleLogout = () => {
        console.log("logging out...");
    };
    return (
        <div className="min-h-screen flex flex-col bg-[#FFFFFF]">
            <CustomerPortalHeader />

            {/* header with profile, security and logout */}
            <div className="bg-[#FBFDFE] border-b border-[#EFEDE9]">
                <div className="container mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8 py-6">
                    {/* profile and security */}
                    <div className="flex space-x-5">
                        <button
                            onClick={() => setActiveTab("profile")}
                            className={`p-2 text-sm font font-medium transition-colors py-[14px] px-3 w-[519px] text-left cursor-pointer ${
                                activeTab === "profile"
                                    ? "text-[#212121] bg-[#F1F5F9] rounded-xl"
                                    : "text-[#94A3B8]"
                            }`}
                        >
                            Profile
                        </button>
                        <button
                            onClick={() => setActiveTab("security")}
                            className={`p-2 text-sm font font-medium transition-colors py-[14px] px-3 w-[519px] text-left cursor-pointer ${
                                activeTab === "security"
                                    ? "text-[#212121] bg-[#F1F5F9] rounded-xl"
                                    : "text-[#94A3B8]"
                            }`}
                        >
                            Security
                        </button>
                    </div>

                    {/* logout */}
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 text-[#E11D48] cursor-pointer"
                    >
                        <SignOut />
                        <span className="text-sm font-medium leading-[160%] -tracking-[0.5%]">
                            Logout
                        </span>
                    </button>
                </div>
            </div>
            {/* main content */}
            <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="max-w-7xl mx-auto border border-[#F4F4F4] p-4 rounded-lg">
                    <div className="max-w-[1248px] border border-[#F4F4F4] p-4 rounded-lg">
                        {activeTab === "profile" ? (
                            <div>
                                <div className="mb-6">
                                    <h3 className="bg-[#FAFAFA] py-4 px-3 rounded-sm text-[#94A3B8] text-sm w-[133px] leading-[100%] tracking-[1.5%]">
                                        Personal Details
                                    </h3>
                                </div>

                                <div className="space-y-6">
                                    {/* first and last name */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm text-[#190F03] font-medium leading-[140%] tracking-[0%]">
                                                First Name{" "}
                                                <span className="text-[#F04438]">
                                                    *
                                                </span>
                                            </label>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            ""
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Settings;
