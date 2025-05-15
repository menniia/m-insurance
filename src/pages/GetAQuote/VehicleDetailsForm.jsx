import React, { useEffect, useState } from "react";
import FormSelect from "./FormSelect";
import { Info, Question } from "@phosphor-icons/react";
import FormButton from "./FormButton";

// Mock data
const usageOptions = [
    { value: "PRV", label: "PRV, Private" },
    { value: "COM", label: "COM, Commercial" },
    { value: "HRE", label: "HRE, Hire" },
];

const coverOptions = [
    { value: "1M", label: "1 Month" },
    { value: "3M", label: "3 Months" },
    { value: "6M", label: "6 Months" },
    { value: "1Y", label: "1 Year" },
];

const currencies = [
    { code: "GHS", description: "GHS" },
    { code: "USD", description: "USD" },
];

const registrationTypes = [
    { code: "Standard", description: "Standard" },
    { code: "Custom", description: "Custom" },
];

const VehicleDetailsForm = ({ vehicleData, onChange, onNext, onPrev }) => {
    const [formValid, setFormValid] = useState(false);

    useEffect(() => {
        // Check if required fields are filled
        const requiredFields = [
            "usage",
            "vehicleValue",
            "cubicCapacity",
            "registrationNumber",
            "yearOfManufacture",
            "numberOfSeats",
            "coverPeriod",
        ];

        const valid = requiredFields.every((field) => vehicleData[field]);
        setFormValid(valid);
    }, [vehicleData]);

    return (
        <div className="flex flex-col gap-6">
            <div className="bg-[#FAFAFA] px-3 py-4 rounded-md text-left w-32">
                <span className="text-sm text-[#94A3B8] font-normal leading-[100%] tracking-[1.5%]">
                    Vehicle Details
                </span>
            </div>

            <div className="p-4 border border-solid border-[#f4f4f4] rounded-md">
                <div className="flex flex-col gap-10">
                    {/* Usage Field */}
                    <div>
                        <div className="flex items-center gap-2 mb-1.5">
                            <label className="text-sm font-medium text-[#212121]">
                                Usage<span className="text-[#f04437]">*</span>
                            </label>
                            <Question className="w-4 h-4 text-[#94A3B8]" />
                        </div>
                        <FormSelect
                            options={usageOptions}
                            value={vehicleData.usage}
                            onChange={(value) => onChange("usage", value)}
                            placeholder="Usage"
                        />
                    </div>

                    {/* Value of vehicle and Cubic Capacity row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <div className="flex items-center gap-2 mb-1.5">
                                <label className="text-sm font-medium text-[#212121]">
                                    Value of vehicle
                                    <span className="text-[#f04437]">*</span>
                                </label>
                            </div>
                            <div className="flex rounded-lg border border-gray-300 overflow-hidden">
                                <select
                                    value={vehicleData.currency}
                                    onChange={(e) =>
                                        onChange("currency", e.target.value)
                                    }
                                    className="px-4 py-3 text-sm focus:outline-none"
                                >
                                    {currencies.map((curr) => (
                                        <option
                                            key={curr.code}
                                            value={curr.code}
                                        >
                                            {curr.description}
                                        </option>
                                    ))}
                                </select>
                                <input
                                    type="text"
                                    value={vehicleData.vehicleValue}
                                    onChange={(e) =>
                                        onChange("vehicleValue", e.target.value)
                                    }
                                    placeholder="Enter Value"
                                    className="flex-1 px-4 py-3 text-sm focus:outline-none"
                                />
                            </div>
                        </div>

                        <div>
                            <div className="flex items-center gap-2 mb-1.5">
                                <label className="text-sm font-medium text-[#212121]">
                                    Cubic Capacity (CC)
                                    <span className="text-[#f04437]">*</span>
                                </label>
                            </div>
                            <div className="relative">
                                <input
                                    type="text"
                                    value={vehicleData.cubicCapacity}
                                    onChange={(e) =>
                                        onChange(
                                            "cubicCapacity",
                                            e.target.value
                                        )
                                    }
                                    placeholder="Should not be less than 110"
                                    className="w-full pl-3 pr-10 py-3 text-base bg-white border border-gray-300 rounded-lg focus:outline-none"
                                />
                                <Info className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                            </div>
                        </div>
                    </div>

                    {/* Registration, Year, and Seats row */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                            <div className="flex items-center gap-2 mb-1.5">
                                <label className="text-sm font-medium text-[#212121]">
                                    Registration number
                                    <span className="text-[#f04437]">*</span>
                                </label>
                            </div>
                            <div className="flex rounded-lg border border-gray-300 overflow-hidden">
                                <select
                                    value={vehicleData.registrationType}
                                    onChange={(e) =>
                                        onChange(
                                            "registrationType",
                                            e.target.value
                                        )
                                    }
                                    className="bg-gray-50 px-4 py-3 text-sm border-r border-gray-300 focus:outline-none"
                                >
                                    {registrationTypes.map((type) => (
                                        <option
                                            key={type.code}
                                            value={type.code}
                                        >
                                            {type.description}
                                        </option>
                                    ))}
                                </select>
                                <input
                                    type="text"
                                    value={vehicleData.registrationNumber}
                                    onChange={(e) =>
                                        onChange(
                                            "registrationNumber",
                                            e.target.value
                                        )
                                    }
                                    placeholder="Enter text"
                                    className="flex-1 px-4 py-3 text-sm focus:outline-none"
                                />
                            </div>
                        </div>

                        <div>
                            <div className="flex items-center gap-2 mb-1.5">
                                <label className="text-sm font-medium text-[#212121]">
                                    Year of Manufacture
                                    <span className="text-[#f04437]">*</span>
                                </label>
                            </div>
                            <input
                                type="text"
                                value={vehicleData.yearOfManufacture}
                                onChange={(e) =>
                                    onChange(
                                        "yearOfManufacture",
                                        e.target.value
                                    )
                                }
                                placeholder="2024"
                                className="block w-full rounded-lg border border-gray-300 px-3 py-3 text-base focus:outline-none"
                            />
                        </div>

                        <div>
                            <div className="flex items-center gap-2 mb-1.5">
                                <label className="text-sm font-medium text-[#212121]">
                                    Number of Seats
                                    <span className="text-[#f04437]">*</span>
                                </label>
                            </div>
                            <input
                                type="number"
                                value={vehicleData.numberOfSeats}
                                onChange={(e) =>
                                    onChange("numberOfSeats", e.target.value)
                                }
                                placeholder="0"
                                className="block w-full rounded-lg border border-gray-300 px-3 py-3 text-base focus:outline-none"
                            />
                        </div>
                    </div>

                    {/* Cover Period and NCD row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <div className="flex items-center gap-2 mb-1.5">
                                <label className="text-sm font-medium text-[#212121]">
                                    Cover Period
                                    <span className="text-[#f04437]">*</span>
                                </label>
                            </div>
                            <FormSelect
                                options={coverOptions}
                                value={vehicleData.coverPeriod}
                                onChange={(value) =>
                                    onChange("coverPeriod", value)
                                }
                                placeholder="Select a Cover Period"
                            />
                        </div>

                        <div>
                            <div className="flex items-center gap-2 mb-1.5">
                                <label className="text-sm font-medium text-[#212121]">
                                    Years of No Claim Discount (NCD)
                                    <span className="text-[#f04437]">*</span>
                                </label>
                            </div>
                            <input
                                type="number"
                                value={vehicleData.noClaimDiscount}
                                onChange={(e) =>
                                    onChange("noClaimDiscount", e.target.value)
                                }
                                placeholder="Not Qualified for NCD"
                                className="block w-full rounded-lg border border-gray-300 px-3 py-3 text-base focus:outline-none"
                            />
                        </div>
                    </div>

                    {/* TPPDL Section */}
                    <div className="flex flex-col gap-1.5">
                        <div className="flex items-center gap-2.5">
                            <span className="font-medium text-[#212121] text-base">
                                TPPDL Info
                            </span>
                            <Question className="w-4 h-4 text-[#94A3B8]" />
                        </div>

                        <div className="flex flex-col gap-3 bg-[#f9f9f9]">
                            <div className="grid grid-cols-1 md:grid-cols-2">
                                <div className="p-6 flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        id="increaseTppdl"
                                        checked={vehicleData.increaseTppdl}
                                        onChange={(e) =>
                                            onChange(
                                                "increaseTppdl",
                                                e.target.checked
                                            )
                                        }
                                        className="w-4 h-4 text-[#69e07a] bg-white border-gray-300 rounded focus:ring-[#69e07a]"
                                    />
                                    <label
                                        htmlFor="increaseTppdl"
                                        className="text-sm font-medium text-[#212121]"
                                    >
                                        Increase Third Party Property Damage
                                        Limit?
                                    </label>
                                </div>

                                <div className="p-6 flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        id="buyBackExcess"
                                        checked={vehicleData.buyBackExcess}
                                        onChange={(e) =>
                                            onChange(
                                                "buyBackExcess",
                                                e.target.checked
                                            )
                                        }
                                        className="w-4 h-4 text-[#69e07a] bg-white border-gray-300 rounded focus:ring-[#69e07a]"
                                    />
                                    <label
                                        htmlFor="buyBackExcess"
                                        className="text-sm font-medium text-[#212121]"
                                    >
                                        Buy Back Excess
                                    </label>
                                </div>
                            </div>

                            {vehicleData.increaseTppdl && (
                                <div className="px-6 pb-6">
                                    <div className="flex flex-col gap-1.5">
                                        <label className="text-sm font-medium text-[#212121]">
                                            Increase standard default TPPDL
                                            <span className="text-[#f04437]">
                                                *
                                            </span>
                                        </label>
                                        <div className="flex items-center border border-solid border-gray-300 rounded-lg overflow-hidden">
                                            <div className="inline-flex items-center px-3.5 py-3 bg-gray-50 rounded-l-lg">
                                                <span className="text-base text-[#212121] font-normal">
                                                    GHS
                                                </span>
                                            </div>
                                            <input
                                                type="text"
                                                value={vehicleData.tppdlAmount}
                                                onChange={(e) =>
                                                    onChange(
                                                        "tppdlAmount",
                                                        e.target.value
                                                    )
                                                }
                                                placeholder="Default from 5,000 to 50,000"
                                                className="flex-1 px-3.5 py-3 focus:outline-none"
                                            />
                                        </div>
                                    </div>
                                </div>
                            )}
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
                    onClick={onNext}
                    variant="primary"
                    disabled={!formValid}
                >
                    Continue
                </FormButton>
            </div>
        </div>
    );
};

export default VehicleDetailsForm;
