import React, { useEffect, useState } from "react";
import { FaRegQuestionCircle } from "react-icons/fa";
import { IoInformationCircleOutline } from "react-icons/io5";
import { RiArrowDropDownLine } from "react-icons/ri";
import { getCurrency, getUsage, getCover, getRegistration, getCoverPeriod } from "../apis/apiservice";
import Select from "react-select";

const Step1 = ({ active, disabled, mixed, size }) => {
  const [currency, setCurrency] = useState([]); // To store the fetched currency data
  const [PurchaseCurrency, setSelectedOption] = useState(""); // To store selected option value
  const [inputValue, setInputValue] = useState(""); // For the input field
  const [usageOptions, setUsageOptions] = useState([]); // Options for dropdown
  const [Usage, setSelectedUsage] = useState([]);
  const [coverOptions, setCoverOptions] = useState([]); // Options for dropdown
  const [selectedCover, setSelectedCover] = useState([]);
  const [coverPeriodOptions, setCoverPeriodOptions] = useState([]); // Options for dropdown
  const [selectedPeriodCover, setSelectedPeriodCover] = useState([]);
  const [registrationType, setRegistrationType] = useState([]);
  const [selectedRegistrationType, setSelectedRegistrationType] = useState("");
  const [ValueOfVehicle, setValueOfVehicle] = useState("");
  const [CubicCapacity, setCubicCapacity] = useState("");
  const [YearOfManufacture, setYearOfManufacture] = useState("");
  // const [YearOfManufacture, setYearOfManufacture] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    // fetch currency
    const fetchCurrency = async () => {
      try {
        const currencyData = await getCurrency();
        setCurrency(currencyData); // Set fetched data to state
        console.log("currency Data:", currencyData); // Log the data for debugging
      } catch (err) {
        setError("Failed to fetch currency data");
        console.error("Error fetching Currency:", err); // Log error if request fails
      }
    };

    // Fetch usage for dropdown
    const fetchUsage = async () => {
      try {
        const usageData = await getUsage();
        const formattedOptions = usageData.map((item) => ({
          value: item.Code,
          label: `${item.Code}, ${item.Description}`,
        }));
        setUsageOptions(formattedOptions);
        console.log("Vehicle Usage Data:", usageData);
      } catch (err) {
        setError(err);
        console.error("Error fetching Vehicle Usage:", err);
      }
    };

    // Fetch usage for dropdown
    const fetchCover = async () => {
      try {
        const coverData = await getCover();
        const formattedOptions = coverData.map((item) => ({
          value: item.Code,
          label: `${item.Code}, ${item.Description}`,
        }));
        setCoverOptions(formattedOptions);
        console.log("Vehicle Cover Data:", coverData);
      } catch (err) {
        setError(err);
        console.error("Error fetching Vehicle Usage:", err);
      }
    };

    const fetchCoverPeriod = async () => {
      try {
        const coverPeriodData = await getCoverPeriod();
        const formattedOptions = coverPeriodData.map((item) => ({
          value: item.Code,
          label: `${item.Description}`,
        }));
        setCoverPeriodOptions(formattedOptions);
        console.log("user Cover Data:", coverPeriodData);
      } catch (err) {
        setError(err);
        console.error("Error fetching Vehicle Usage:", err);
      }
    };


    // Fetch usage for dropdown
    const fetchRegistrationType = async () => {
      try {
        const registrationTypeData = await getRegistration();
        setRegistrationType(registrationTypeData); // Use as-is
        console.log("Vehicle Registration Data:", registrationTypeData);
      } catch (err) {
        setError(err);
        console.error("Error fetching Vehicle Usage:", err);
      }
    };


    fetchCurrency();
    fetchUsage();
    fetchCover();
    fetchRegistrationType();
    fetchCoverPeriod();
  }, []);

  // Handle dropdown change
  const handleUsageChange = (selected) => {
    setSelectedUsage(selected);
    console.log("Selected Vehicle Usage:", selected);
  };

  const handleCoverChange = (selected) => {
    setSelectedCover(selected);
    console.log("Selected Vehicle Cover:", selected);
  };

  const handleCoverPeriodChange = (e) => {
    setSelectedPeriodCover(e.target.value);
    console.log("Selected Vehicle Cover:", selected);
  };

  const handleCurrencyChange = (e) => {
    setSelectedOption(e.target.value); // Update selected currency option
    console.log("Selected Currency:", e.target.value);
  };

  const handleRegistrationTypeChange = (e) => {
    setSelectedRegistrationType(e.target.value); // Update selected currency option
    console.log("Selected Number:", e.target.value);
  };

  const handleInputChange = (e) => {
    setInputValue(e.target.value); // Update the input field value
  };

  return (
    <div className="flex flex-col items-start justify-center gap-6 p-4 relative self-stretch w-full flex-[0_0_auto] rounded-md border border-solid border-[#f4f4f4]">
      <div className="inline-flex flex-col items-center justify-center gap-6 px-3 py-4 relative flex-[0_0_auto] bg-[#f9f9f9] rounded">
        <div className="relative w-fit mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-Regular',Helvetica] font-normal text-gray-400 text-sm tracking-[0.21px] leading-[14px] whitespace-nowrap">
          Vehicle Details
        </div>
      </div>

      <div className="flex flex-col items-start gap-10 relative self-stretch w-full flex-[0_0_auto]">
        <div className="self-stretch w-full flex-[0_0_auto] flex flex-col items-start relative">
          <div className="gap-1.5 self-stretch w-full flex-[0_0_auto] flex flex-col items-start relative">
            <div className="flex flex-col items-start gap-1.5 relative self-stretch w-full flex-[0_0_auto]">
              <div className="flex items-center gap-2 relative self-stretch w-full flex-[0_0_auto]">
                <p className="relative w-fit mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-Medium',Helvetica] font-medium text-transparent text-sm tracking-[0] leading-[19.6px] whitespace-nowrap">
                  <span className="text-[#212121]">Usage</span>

                  <span className="text-[#f04437]">*</span>
                </p>

                <FaRegQuestionCircle
                  className="!relative !w-4 !h-4"
                  color="#94A3B8"
                />
              </div>

              <div className="mt-2 w-full">
                <Select
                  options={usageOptions}
                  value={Usage}
                  onChange={handleUsageChange}
                  placeholder="Select a Usage..."
                  isSearchable={true}
                  className="w-full"
                  styles={{
                    control: (provided) => ({
                      ...provided,
                      height: "50px", // Increased height
                      borderRadius: "8px",
                      borderColor: "#D1D5DB",
                      fontSize: "16px",
                      boxShadow: "none",
                    }),
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-start gap-4 relative w-full flex-wrap">
          {/* First Column: Value of vehicle */}
          <div className="flex-col flex-1 grow flex relative">
            <div className="flex flex-col items-start gap-1.5 w-full">
              <div className="flex items-center gap-2 w-full">
                <p className="w-fit mt-[-1.00px] font-medium text-sm leading-[19.6px] whitespace-nowrap">
                  <span className="text-[#212121]">Value of vehicle</span>
                  <span className="text-[#f04437]">*</span>
                </p>
              </div>

              <div className="flex items-center border border-gray-300 rounded-lg w-full">
                <select
                  value={PurchaseCurrency}
                  onChange={handleCurrencyChange}
                  className="px-4 py-3 text-sm bg-gray-50 border-r border-gray-300 rounded-l-lg focus:outline-none "
                >
                  {currency.map((currencyItem, index) => (
                    <option key={index} value={currencyItem.Code}>
                      {currencyItem.Description}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  value={ValueOfVehicle}
                  onChange={handleInputChange}
                  className="flex-1 px-4 py-3 text-sm bg-white rounded-l-lg focus:outline-none "
                  placeholder="Enter Value"
                />
              </div>
              {error && <p className="text-red-500 mt-2">{error}</p>}
            </div>
          </div>

          {/* Second Column: Cubic Capacity (CC) */}
          <div className="flex-col flex-1 grow flex relative">
            <div className="flex items-center gap-2 w-full">
              <p className="w-fit mt-[-1.00px] font-medium text-sm leading-[19.6px] whitespace-nowrap">
                <span className="text-[#212121]">Cubic Capacity (CC)</span>
                <span className="text-[#f04437]">*</span>
              </p>
            </div>

            <div className="mt-1">
              <div className="relative">
                <input
                  type="text"
                  value={CubicCapacity}
                  onChange={handleInputChange}
                  placeholder="Should not be less than 110"
                  className="w-full pl-3 pr-10 py-3 text-base text-gray-900 bg-white border border-gray-300 rounded-lg focus:outline-none "
                />
                <IoInformationCircleOutline
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                  size={20}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-start gap-4 relative self-stretch w-full flex-[0_0_auto]">
          <div className="w-[295px] self-stretch flex flex-col items-start relative">
            <div className="flex flex-col items-start gap-1.5 relative self-stretch w-full flex-[0_0_auto]">
              <div className="flex flex-col items-start gap-1.5 relative self-stretch w-full flex-[0_0_auto]">
                <div className="flex items-center gap-2 relative self-stretch w-full flex-[0_0_auto]">
                  <p className="relative w-fit mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-Medium',Helvetica] font-medium text-transparent text-sm tracking-[0] leading-[19.6px] whitespace-nowrap">
                    <span className="text-[#212121]">Registration number</span>

                    <span className="text-[#f04437]">*</span>
                  </p>
                </div>

                <div className="flex items-center border border-gray-300 rounded-lg w-full">
                  <select
                    value={selectedRegistrationType}
                    onChange={handleRegistrationTypeChange}
                    className="px-4 py-3 text-sm bg-gray-50 border-r border-gray-300 rounded-l-lg focus:outline-none "
                  >
                    {registrationType.map((registrationTypeItem, index) => (
                     <option key={index} value={registrationTypeItem.Code}>
                     {registrationTypeItem.Description}
                   </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    value={inputValue}
                    onChange={handleInputChange}
                    className="flex-1 px-4 py-3 text-sm bg-white rounded-l-lg focus:outline-none "
                    placeholder="Enter text"
                  />
                </div>
                {error && <p className="text-red-500 mt-2">{error}</p>}
              </div>
            </div>
          </div>

          <div className="flex-col items-start flex-1 grow flex relative self-stretch">
            <div className="flex flex-col items-start gap-1.5 relative self-stretch w-full flex-[0_0_auto]">
              <div className="flex flex-col items-start gap-1.5 relative self-stretch w-full flex-[0_0_auto]">
                <div className="flex items-center gap-2 relative self-stretch w-full flex-[0_0_auto]">
                  <p className="relative w-fit mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-Medium',Helvetica] font-medium text-transparent text-sm tracking-[0] leading-[19.6px] whitespace-nowrap">
                    <span className="text-[#212121]">Year of Manufacture</span>

                    <span className="text-[#f04437]">*</span>
                  </p>
                </div>

                <input
                value={YearOfManufacture}
                onChange={handleInputChange}
                  type="text"
                  placeholder="2024"
                  autoComplete="given-name"
                  className="block w-full rounded-md bg-white px-3 py-3 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2  sm:text-sm/6"
                />
              </div>
            </div>
          </div>
          <div className="flex-1 grow flex flex-col items-start relative">
            <div className="flex flex-col items-start gap-1.5 relative self-stretch w-full flex-[0_0_auto]">
              <div className="flex flex-col items-start gap-1.5 relative self-stretch w-full flex-[0_0_auto]">
                <div className="flex items-center gap-2 relative self-stretch w-full flex-[0_0_auto]">
                  <p className="relative w-fit mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-Medium',Helvetica] font-medium text-transparent text-sm tracking-[0] leading-[19.6px] whitespace-nowrap">
                    <span className="text-[#212121]">Number of Seats</span>

                    <span className="text-[#f04437]">*</span>
                  </p>
                </div>

                <input
                 value={YearOfManufacture}
                 onChange={handleInputChange}
                  type="number"
                  placeholder="0"
                  autoComplete="given-name"
                  className="block w-full rounded-md bg-white px-3 py-3 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2  sm:text-sm/6"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-start gap-4 relative self-stretch w-full flex-[0_0_auto]">
          <div className="flex-1 grow flex flex-col items-start relative">
            <div className="flex flex-col items-start gap-1.5 relative self-stretch w-full flex-[0_0_auto]">
              <div className="flex flex-col items-start gap-1.5 relative self-stretch w-full flex-[0_0_auto]">
                <div className="flex items-center gap-2 relative self-stretch w-full flex-[0_0_auto]">
                  <p className="relative w-fit mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-Medium',Helvetica] font-medium text-transparent text-sm tracking-[0] leading-[19.6px] whitespace-nowrap">
                    <span className="text-[#212121]">Cover Period</span>

                    <span className="text-[#f04437]">*</span>
                  </p>
                </div>

                <div className=" w-full">
                  <Select
                    options={coverPeriodOptions}
                    value={selectedPeriodCover}
                    onChange={handleCoverPeriodChange}
                    placeholder="Select a Cover Period"
                    isSearchable={true}
                    className="w-full"
                    styles={{
                      control: (provided) => ({
                        ...provided,
                        height: "50px", // Increased height
                        borderRadius: "8px",
                        borderColor: "#D1D5DB",
                        fontSize: "16px",
                        boxShadow: "none",
                      }),
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="flex-col items-start flex-1 grow flex relative self-stretch">
            <div className="flex flex-col items-start gap-1.5 relative self-stretch w-full flex-[0_0_auto]">
              <div className="flex flex-col items-start gap-1.5 relative self-stretch w-full flex-[0_0_auto]">
                <div className="flex items-center gap-2 relative self-stretch w-full flex-[0_0_auto]">
                  <p className="relative w-fit mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-Medium',Helvetica] font-medium text-transparent text-sm tracking-[0] leading-[19.6px] whitespace-nowrap">
                    <span className="text-[#212121]">
                      Years of No Claim Discount (NCD)
                    </span>

                    <span className="text-[#f04437]">*</span>
                  </p>
                </div>

                <input
                  id="first-name"
                  name="first-name"
                  type="number"
                  placeholder="Not Qualified for NCD"
                  autoComplete="given-name"
                  className="block w-full rounded-md bg-white px-3 py-3 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2  sm:text-sm/6"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start gap-1.5 relative self-stretch w-full flex-[0_0_auto]">
          <div className="inline-flex items-center justify-center gap-2.5 relative flex-[0_0_auto]">
            <div className="relative w-fit [font-family:'Plus_Jakarta_Sans-Medium',Helvetica] font-medium text-mojoprimarydark-text text-base tracking-[0.24px] leading-4 whitespace-nowrap">
              TPPDL Info
            </div>

            <FaRegQuestionCircle
              className="!relative !w-4 !h-4"
              color="#94A3B8"
            />
          </div>

          <div className="flex flex-col items-start gap-3 pt-0 pb-3 px-0 relative self-stretch w-full flex-[0_0_auto] bg-[#f9f9f9]">
            <div className="flex items-center relative self-stretch w-full flex-[0_0_auto]">
              <div className="w-[389px] flex items-center gap-2 p-6 relative bg-[#f9f9f9]">
                <div className="gap-2 inline-flex items-center relative flex-[0_0_auto]">
                  <input
                    type="checkbox"
                    checked={active}
                    disabled={disabled}
                    className={`checkbox ${size}`}
                  />
                  <p className="relative w-fit [font-family:'Plus_Jakarta_Sans-Medium',Helvetica] font-medium text-mojoprimarydark-text text-sm tracking-[0.21px] leading-[14px] whitespace-nowrap">
                    {" "}
                    Increase Third Party Property Damage Limit?
                  </p>
                </div>
              </div>

              <div className="flex-1 grow flex items-center gap-2 p-6 relative bg-[#f9f9f9]">
                <div className="inline-flex items-center gap-2 relative flex-[0_0_auto]">
                  <input
                    type="checkbox"
                    checked={active}
                    disabled={disabled}
                    className={`checkbox ${size}`}
                  />
                  <div className="relative w-fit [font-family:'Plus_Jakarta_Sans-Medium',Helvetica] font-medium text-mojoprimarydark-text text-sm tracking-[0.21px] leading-[14px] whitespace-nowrap">
                    Buy Back Excess
                  </div>
                </div>
              </div>
            </div>

            <div className="w-[449px] h-[76px] px-6 py-0 flex flex-col items-start relative">
              <div className="flex flex-col items-start gap-1.5 relative self-stretch w-full flex-[0_0_auto]">
                <div className="flex flex-col items-start gap-1.5 relative self-stretch w-full flex-[0_0_auto]">
                  <div className="flex items-center gap-2 relative self-stretch w-full flex-[0_0_auto]">
                    <p className="relative w-fit mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-Medium',Helvetica] font-medium text-transparent text-sm tracking-[0] leading-[19.6px] whitespace-nowrap">
                      <span className="text-[#212121]">
                        Increase standard default TPPDL
                      </span>

                      <span className="text-[#f04437]">*</span>
                    </p>
                  </div>

                  <div className="flex items-center w-full bg-white rounded-lg overflow-hidden border border-solid border-gray-200 shadow-shadow-xs">
                    {/* Currency Prefix Section */}
                    <div className="inline-flex items-center gap-0.5 pl-3.5 pr-3 py-3 bg-gray-50 rounded-[8px_0px_0px_8px]">
                      <div className="relative w-fit mt-[-1.00px] font-normal text-mojoprimarydark-text text-base leading-[25.6px]">
                        GHS
                      </div>
                    </div>

                    {/* Input Section */}
                    <div className="flex items-center gap-2 px-3.5 py-2 bg-white flex-1 rounded-[0px_8px_8px_0px]">
                      <input
                        type="text"
                        className="w-full text-base text-gray-900 placeholder:text-gray-400 focus:outline-none rounded-md py-2 pl-3 pr-3"
                        placeholder="Default from 5,000 to 50,000"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Step1;
