import { Phone, UserCircle } from "@phosphor-icons/react";
import { useEffect, useState } from "react";
import FormButton from "./FormButton";

const PersonalDetailsForm = ({ personalData, onChange, onPrev, onSubmit }) => {
    const [formValid, setFormValid] = useState(false);

    useEffect(() => {
        // Check if required fields are filled
        const requiredFields = [
            "firstName",
            "lastName",
            "phoneNumber",
            "email",
        ];
        const valid = requiredFields.every((field) => personalData[field]);
        setFormValid(valid);
    }, [personalData]);

    const handleInputChange = (field) => (e) => {
        onChange(field, e.target.value);
    };

    return (
        <div className="flex flex-col gap-6">
            <div className="bg-[#f9f9f9] px-3 py-4 rounded-md text-left w-[133px]">
                <span className="text-sm text-gray-400 font-normal">
                    Personal Details
                </span>
            </div>

            <div className="p-4 border border-solid border-[#f4f4f4] rounded-md">
                <div className="flex flex-col gap-6">
                    {/* First Name and Last Name row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <div className="flex items-center gap-2 mb-1.5">
                                <label className="text-sm font-medium text-[#212121]">
                                    First Name
                                    <span className="text-[#f04437]">*</span>
                                </label>
                            </div>
                            <input
                                type="text"
                                value={personalData.firstName}
                                onChange={handleInputChange("firstName")}
                                placeholder="First Name"
                                className="w-full px-3 py-3 text-base bg-white border border-gray-300 rounded-lg focus:outline-none"
                            />
                        </div>

                        <div>
                            <div className="flex items-center gap-2 mb-1.5">
                                <label className="text-sm font-medium text-[#212121]">
                                    Last Name
                                    <span className="text-[#f04437]">*</span>
                                </label>
                            </div>
                            <input
                                type="text"
                                value={personalData.lastName}
                                onChange={handleInputChange("lastName")}
                                placeholder="Last Name"
                                className="w-full px-3 py-3 text-base bg-white border border-gray-300 rounded-lg focus:outline-none"
                            />
                        </div>
                    </div>

                    {/* Phone Number */}
                    <div>
                        <div className="flex items-center gap-2 mb-1.5">
                            <label className="text-sm font-medium text-[#212121]">
                                Phone Number
                                <span className="text-[#f04437]">*</span>
                            </label>
                        </div>
                        <div className="relative">
                            <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                            <input
                                type="text"
                                value={personalData.phoneNumber}
                                onChange={handleInputChange("phoneNumber")}
                                placeholder="+233xxxxxxxx"
                                className="w-full pl-10 pr-4 py-3 text-base border border-gray-300 rounded-lg focus:outline-none"
                            />
                        </div>
                    </div>

                    {/* Email Address */}
                    <div>
                        <div className="flex items-center gap-2 mb-1.5">
                            <label className="text-sm font-medium text-[#212121]">
                                Email Address
                                <span className="text-[#f04437]">*</span>
                            </label>
                        </div>
                        <div className="relative">
                            <UserCircle className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                            <input
                                type="email"
                                value={personalData.email}
                                onChange={handleInputChange("email")}
                                placeholder="Enter your email"
                                className="w-full pl-10 pr-4 py-3 text-base border border-gray-300 rounded-lg focus:outline-none"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-between gap-6 mt-4">
                <FormButton
                    onClick={onPrev}
                    variant="secondary"
                    disabled={false}
                >
                    Go back
                </FormButton>
                <FormButton
                    onClick={onSubmit}
                    variant="submit"
                    disabled={!formValid}
                >
                    Submit for quote
                </FormButton>
            </div>
        </div>
    );
};

export default PersonalDetailsForm;
