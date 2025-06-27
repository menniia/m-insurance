import { useState } from "react";
import CustomerPortalHeader from "./CustomerPortalHeader";
import { LockSimple, Phone, SignOut, UserCircle } from "@phosphor-icons/react";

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

    const handleChangePassword = () => {
        console.log("open change password modal..");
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
                                            <label className="block text-sm text-[#190F03] mb-[6px] font-medium leading-[140%] tracking-[0%]">
                                                First Name{" "}
                                                <span className="text-[#F04438]">
                                                    *
                                                </span>
                                            </label>
                                            <input
                                                type="text"
                                                value={formData.firstName}
                                                onChange={(e) =>
                                                    handleInputChange(
                                                        "firstName",
                                                        e.target.value
                                                    )
                                                }
                                                className="w-full px-4 py-3 border border-[#E2E8F0] rounded-lg"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm text-[#190F03] mb-[6px] font-medium leading-[140%] tracking-[0%]">
                                                Last Name{" "}
                                                <span className="text-[#F04438]">
                                                    *
                                                </span>
                                            </label>
                                            <input
                                                type="text"
                                                value={formData.lastName}
                                                onChange={(e) =>
                                                    handleInputChange(
                                                        "lastname",
                                                        e.target.value
                                                    )
                                                }
                                                className="w-full px-4 py-3 border border-[#E2E8F0] rounded-lg"
                                            />
                                        </div>
                                    </div>

                                    {/* phone Number */}
                                    <div>
                                        <label className="block text-sm text-[#190F03] mb-[6px] font-medium leading-[140%] tracking-[0%]">
                                            Phone Number{" "}
                                            <span className="text-[#F04438]">
                                                *
                                            </span>
                                        </label>
                                        <div className="relative">
                                            <div className="absolute left-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
                                                <Phone
                                                    size={24}
                                                    className="text-[#94A3B8]"
                                                />
                                            </div>
                                            <input
                                                type="tel"
                                                value={formData.phoneNumber}
                                                onChange={(e) =>
                                                    handleInputChange(
                                                        "phoneNumber",
                                                        e.target.value
                                                    )
                                                }
                                                className="w-full pl-12 pr-4 py-3 border border-[#E2E8F0] rounded-lg"
                                            />
                                        </div>
                                    </div>

                                    {/* email */}
                                    <div>
                                        <label className="block text-sm text-[#190F03] mb-[6px] font-medium leading-[140%] tracking-[0%]">
                                            Email address{" "}
                                            <span className="text-[#F04438]">
                                                *
                                            </span>
                                        </label>
                                        <div className="relative">
                                            <div className="absolute left-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
                                                <UserCircle
                                                    size={24}
                                                    className="text-[#94A3B8]"
                                                />
                                            </div>
                                            <input
                                                type="tel"
                                                value={formData.email}
                                                onChange={(e) =>
                                                    handleInputChange(
                                                        "email",
                                                        e.target.value
                                                    )
                                                }
                                                className="w-full pl-12 pr-4 py-3 border border-[#E2E8F0] rounded-lg"
                                            />
                                        </div>
                                        <p className="text-[#667085] text-sm leading-[100%] tracking-[0%] mt-[6px]">
                                            Emails would be sent to this address
                                        </p>
                                    </div>
                                </div>

                                <hr className="mt-6 mb-6 text-[#E2E8F0]" />

                                <div>
                                    <button
                                        onClick={handleUpdate}
                                        className="px-6 py-5 border border-[#F1F5F9] bg-[#E2E8F0] rounded-3xl text-[18px] text-[#94A3B8] font-semibold leading-[100%] -tracking-[1%] cursor-pointer"
                                    >
                                        Update
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div>
                                <div className="mb-6">
                                    <h3 className="bg-[#FAFAFA] py-4 px-3 rounded-sm text-[#94A3B8] text-sm w-[160px] leading-[100%] tracking-[1.5%]">
                                        Login and Password
                                    </h3>
                                </div>

                                <div className="space-y-6">
                                    {/* phone number and email */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm text-[#190F03] mb-[6px] font-medium leading-[140%] tracking-[0%]">
                                                Phone Number{" "}
                                                <span className="text-[#F04438]">
                                                    *
                                                </span>
                                            </label>
                                            <input
                                                type="text"
                                                value={formData.phoneNumber}
                                                onChange={(e) =>
                                                    handleInputChange(
                                                        "phoneNumber",
                                                        e.target.value
                                                    )
                                                }
                                                className="w-full px-4 py-3 border border-[#E2E8F0] rounded-lg"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm text-[#190F03] mb-[6px] font-medium leading-[140%] tracking-[0%]">
                                                Email Address{" "}
                                                <span className="text-[#F04438]">
                                                    *
                                                </span>
                                            </label>
                                            <input
                                                type="text"
                                                value={formData.email}
                                                onChange={(e) =>
                                                    handleInputChange(
                                                        "email",
                                                        e.target.value
                                                    )
                                                }
                                                className="w-full px-4 py-3 border border-[#E2E8F0] rounded-lg"
                                            />
                                        </div>
                                    </div>

                                    {/* password */}
                                    <div>
                                        <label className="block text-sm text-[#190F03] mb-[6px] font-medium leading-[140%] tracking-[0%]">
                                            Password{" "}
                                            <span className="text-[#F04438]">
                                                *
                                            </span>
                                        </label>
                                        <div className="relative">
                                            <div className="absolute left-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
                                                <LockSimple
                                                    size={24}
                                                    className="text-[#94A3B8]"
                                                />
                                            </div>
                                            <input
                                                type="password"
                                                value={formData.password}
                                                onChange={(e) =>
                                                    handleInputChange(
                                                        "password",
                                                        e.target.value
                                                    )
                                                }
                                                readOnly
                                                className="w-full pl-12 pr-4 py-3 border border-[#E2E8F0] rounded-lg"
                                            />
                                            <button
                                                onClick={handleChangePassword}
                                                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-[#4500FF] text-sm font-medium leading-[140%] tracking-[0%] cursor-pointer"
                                            >
                                                Change Password
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                <hr className="mt-6 mb-6 text-[#E2E8F0]" />

                                <div>
                                    <button
                                        onClick={handleUpdate}
                                        className="px-6 py-5 border border-[#F1F5F9] bg-[#E2E8F0] rounded-3xl text-[18px] text-[#94A3B8] font-semibold leading-[100%] -tracking-[1%] cursor-pointer"
                                    >
                                        Update
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Settings;
