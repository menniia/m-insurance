import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import logo from "../assets/images/logoblack.svg";
import { Car, Files, Folder } from "@phosphor-icons/react";

const CheckPolicy = () => {
    const [insuranceCompany, setInsuranceCompany] = useState("");
    const [product, setProduct] = useState("");
    const [searchOption, setSearchOption] = useState("");
    const [searchValue, setSearchValue] = useState("");
    const [searchResults, setSearchResults] = useState([]);
    const [hasSearched, setHasSearched] = useState(false);
    const navigate = useNavigate();
    const handlepaymentformsRedirect = () => {
        navigate("/momo-payment");
    };

    const completeForm =
        insuranceCompany && product && searchOption && searchValue;

    const handleSubmit = (e) => {
        e.preventDefault();
        setHasSearched(true);

        if (completeForm) {
            setSearchResults([
                {
                    insuranceCompany: "Hollard Insurance",
                    policyNumber: "ABC123",
                    name: "Donatus Mennia-Quansah",
                    renewalPremium: 483,
                    vehicleModel: "Kia Spectra",
                    expiryDate: "12/12/2023",
                },
            ]);
        }
    };

    const handleReset = () => {
        setInsuranceCompany("");
        setProduct("");
        setSearchOption("");
        setSearchValue("");
        setSearchResults([]);
        setHasSearched(false);
    };
    return (
        <div className="min-h-screen">
            {/* Navbar */}
            <nav className="bg-gray-800 py-3">
                <div className="container mx-auto px-4 flex justify-between items-center">
                    <Link to="/" className="flex items-center justify-center">
                        <img
                            className="relative w-[90px] sm:w-[150px] h-8"
                            alt="Original on"
                            src={logo}
                        />
                        <span className="font-bold text-xs md:text-lg text-[#69E07A] leading-[90%]">
                            Insurance
                        </span>
                    </Link>

                    <div className="flex flex-col gap-1">
                        <div className="text-white text-base md:text-2xl font-bold">
                            Check Policy Status
                        </div>
                        <div className="text-xs font-medium text-[#FFFFFF] leading-[16.8px]">
                            Search for your policy
                        </div>
                    </div>
                </div>
            </nav>

            <div className="bg-[#FBFDFE] p-5 md:p-10">
                {/* Content */}
                <div className="p-4 md:p-10 bg-[#FFFFFF] rounded-2xl border border-[#EFEDE9] flex-grow">
                    <div className="container mx-auto">
                        {/* Search Criteria */}
                        <div className="bg-white rounded-lg border border-[#F7F7F7] p-6 md:mt-0 mt-6 relative">
                            <div className="absolute p-3 -top-7 left-4 bg-[#FAFAFA] text-[#94A3B8] px-3 py-1 text-[12px] leading-[12px]">
                                <p>Search Criteria</p>
                            </div>
                            <form
                                onSubmit={handleSubmit}
                                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                            >
                                <div className="space-y-4">
                                    <div>
                                        <label
                                            htmlFor="insurance"
                                            className="block text-sm font-medium text-[#212121]"
                                        >
                                            {" "}
                                            Insurance Company{" "}
                                            <span className="text-[#F04438]">
                                                {" "}
                                                *
                                            </span>{" "}
                                        </label>
                                        <select
                                            name="insurance"
                                            id="insurance"
                                            value={insuranceCompany}
                                            onChange={(e) =>
                                                setInsuranceCompany(
                                                    e.target.value
                                                )
                                            }
                                            className="mt-1 block w-full rounded-lg border border-[#E2E8F0] focus:border-blue-500 focus:ring-blue-500 py-3 px-[14px] text-[#E2E8F0]"
                                        >
                                            <option value="">Select</option>
                                            <option value="company1">
                                                Star Insurance
                                            </option>
                                            <option value="company2">
                                                Enterprise Insurance
                                            </option>
                                        </select>
                                    </div>
                                    <div>
                                        <label
                                            htmlFor="product"
                                            className="block text-sm font-medium text-[#212121]"
                                        >
                                            Product{" "}
                                            <span className="text-[#F04438]">
                                                {" "}
                                                *
                                            </span>{" "}
                                        </label>
                                        <select
                                            name="product"
                                            id="product"
                                            value={product}
                                            onChange={(e) =>
                                                setProduct(e.target.value)
                                            }
                                            className="mt-1 block w-full rounded-lg border border-[#E2E8F0 focus:border-blue-500 focus:ring-blue-500 py-3 px-[14px] text-[#E2E8F0]"
                                        >
                                            <option value="">Select</option>
                                            <option value="product1">
                                                Motor
                                            </option>
                                            <option value="product2">
                                                Life
                                            </option>
                                        </select>
                                    </div>
                                </div>

                                <div className="space-x-4">
                                    <label
                                        htmlFor="searchOptions"
                                        className="block text-sm font-medium text-[#212121] mb-4"
                                    >
                                        Select Option{" "}
                                        <span className="text-[#F04438]">
                                            *
                                        </span>{" "}
                                    </label>
                                    <div className="space-x-2">
                                        <div className="flex items-center mb-5">
                                            <input
                                                type="radio"
                                                name="searchOptions"
                                                id="vehicleRegistrationNumber"
                                                value="vehicle"
                                                checked={
                                                    searchOption === "vehicle"
                                                }
                                                onChange={(e) =>
                                                    setSearchOption(
                                                        e.target.value
                                                    )
                                                }
                                                className="h-4 w-4 text-[#212121] focus:ring-[#212121]"
                                            />
                                            <label
                                                htmlFor="searchOption"
                                                className="ml-2 text-sm text-[#212121]"
                                            >
                                                Vehicle Registration Number
                                            </label>
                                        </div>
                                        <div className="flex items-center">
                                            <input
                                                type="radio"
                                                name="searchOptions"
                                                id="policyNumber"
                                                value="policy"
                                                checked={
                                                    searchOption === "policy"
                                                }
                                                onChange={(e) =>
                                                    setSearchOption(
                                                        e.target.value
                                                    )
                                                }
                                                className="h-4 w-4 text-[#212121] focus:ring-[#212121]"
                                            />
                                            <label
                                                htmlFor="searchOption"
                                                className="ml-2 text-sm text-[#212121]"
                                            >
                                                Policy Number
                                            </label>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <button
                                        type="button"
                                        onClick={handleReset}
                                        className="text-sm text-[#212121] hover:text-[#5C20FF] float-right"
                                    >
                                        Reset
                                    </button>
                                    {searchOption && (
                                        <div className="space-y-2">
                                            <label
                                                htmlFor="search"
                                                className="block text-sm font-medium text-[#190F03]"
                                            >
                                                {searchOption === "vehicle"
                                                    ? "Vehicle Registration Number"
                                                    : "Policy Number"}{" "}
                                                <span className="text-[#F04438]">
                                                    *
                                                </span>
                                            </label>
                                            <div className="relative">
                                                <input
                                                    type="text"
                                                    name="search"
                                                    id="search"
                                                    value={searchValue}
                                                    onChange={(e) =>
                                                        setSearchValue(
                                                            e.target.value
                                                        )
                                                    }
                                                    className="block w-full rounded-lg border border-[#E2E8F0] focus:border-blue-500 focus:ring-blue-500 py-3 pl-12 px-2 text-[#212121]"
                                                    placeholder={
                                                        searchOption ===
                                                        "vehicle"
                                                            ? "GX-1923-24"
                                                            : "Enter Number"
                                                    }
                                                />
                                                <div className="absolute inset-y-0 left-3 flex justify-center items-center pointer-events-none">
                                                    {searchOption ===
                                                    "vehicle" ? (
                                                        <Car
                                                            size={24}
                                                            className="text-[#94A3B8]"
                                                        />
                                                    ) : (
                                                        <Files
                                                            size={24}
                                                            className="text-[#94A3B8]"
                                                        />
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    <button
                                        type="submit"
                                        disabled={!completeForm}
                                        className="mt-4 w-full sm:w-40 bg-[#4500ff] text-[#FFFFFF] py-2 px-4 rounded-full disabled:bg-[#E2E8F0] disabled:text-[#A7B4C6] disabled:cursor-not-allowed"
                                    >
                                        Search
                                    </button>
                                </div>
                            </form>
                        </div>

                        {/* Search Results */}
                        <div className="mt-8">
                            <h2 className="text-lg font-bold mb-6">
                                Search Results
                            </h2>
                            {hasSearched ? (
                                searchResults.length > 0 ? (
                                    <div className="bg-white rounded-lg shadow-md overflow-x-auto">
                                        <table className="min-w-full divide-y divide-gray-200">
                                            <thead className="bg-gray-50">
                                                <tr>
                                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-200 uppercase tracking-wider">
                                                        Motor - Third Party
                                                    </th>
                                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-200 uppercase tracking-wider">
                                                        Policy Number
                                                    </th>
                                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-200 uppercase tracking-wider">
                                                        Name
                                                    </th>
                                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-200 uppercase tracking-wider">
                                                        Renewal Premium
                                                    </th>
                                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-200 uppercase tracking-wider">
                                                        Vehicle Model
                                                    </th>
                                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-200 uppercase tracking-wider">
                                                        Expiry Date
                                                    </th>
                                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-200 uppercase tracking-wider">
                                                        Action
                                                    </th>
                                                </tr>
                                            </thead>
                                            <tbody className="bg-white divide-y divide-gray-50">
                                                {searchResults.map(
                                                    (result, index) => (
                                                        <tr key={index}>
                                                            <td className="px-6 py-4 whitespace-nowrap">
                                                                {
                                                                    result.insuranceCompany
                                                                }
                                                            </td>
                                                            <td className="px-6 py-4 whitespace-nowrap">
                                                                {
                                                                    result.policyNumber
                                                                }
                                                            </td>
                                                            <td className="px-6 py-4 whitespace-nowrap">
                                                                {result.name}
                                                            </td>
                                                            <td className="px-6 py-4 whitespace-nowrap">
                                                                GHS{" "}
                                                                {
                                                                    result.renewalPremium
                                                                }
                                                            </td>
                                                            <td className="px-6 py-4 whitespace-nowrap">
                                                                {
                                                                    result.vehicleModel
                                                                }
                                                            </td>
                                                            <td className="px-6 py-4 whitespace-nowrap">
                                                                {
                                                                    result.expiryDate
                                                                }
                                                            </td>
                                                            <td className="px-6 py-4 whitespace-nowrap">
                                                                <button
                                                                    onClick={
                                                                        handlepaymentformsRedirect
                                                                    }
                                                                    className="bg-[#4500FF] py-3 px-8 text-[#FFFFFF] rounded-3xl"
                                                                >
                                                                    RENEW
                                                                </button>
                                                            </td>
                                                        </tr>
                                                    )
                                                )}
                                            </tbody>
                                        </table>
                                    </div>
                                ) : (
                                    <div className="bg-[#E2E8F0] border-t-4 border-[#212121] rounded-sm p-12 flex flex-col items-center justify-center">
                                        <Folder
                                            size={128}
                                            className="text-[#E2E8F0]"
                                        />
                                    </div>
                                )
                            ) : (
                                <div className="bg-[#F7F7F7] border-t-4 border-[#212121] rounded-lg p-12 flex flex-col items-center justify-center h-94">
                                    <Folder
                                        size={128}
                                        className="text-[#E2E8F0]"
                                    />
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                <div className="flex items-center justify-center mt-10">
                    <div className="text-[#94A3B8] text-sm font-medium leading-[14px]">
                        <p>
                            Powered by &copy; {new Date().getFullYear()} Mojo
                            Payment Limited
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CheckPolicy;
