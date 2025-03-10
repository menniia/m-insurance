import React, { useEffect, useState } from "react";
import activa from "../assets/images/activa.png";
import done from "../assets/images/donewel.png";
import enter from "../assets/images/enterprise.png";
import ghana from "../assets/images/assurance.png";
import holland from "../assets/images/holland.png";
import salm from "../assets/images/sanlam.png";
import star from "../assets/images/star.png";
import sunu from "../assets/images/sunu.png";
import vangurd from "../assets/images/vangurd.png";
import { useNavigate } from "react-router-dom";
import logo from "../assets/images/mojoLogo.png";
import { Mail, Phone } from "lucide-react";
import { getCurrency, getUsage } from "../apis/apiservice";
import { FaRegQuestionCircle } from "react-icons/fa";
import { IoInformationCircleOutline } from "react-icons/io5";
import Select from "react-select";

const ProcessQuote = ({ active, disabled, mixed, size }) => {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    amount: "",
  });

  const [usageOptions, setUsageOptions] = useState([]); // Options for dropdown
  const [selectedUsage, setSelectedUsage] = useState(null);
  const [currency, setCurrency] = useState([]); // To store the fetched currency data
    const [selectedOption, setSelectedOption] = useState(""); // To store selected option value
    const [inputValue, setInputValue] = useState(""); // For the input field
    const [error, setError] = useState("");

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);
  const [activeTab, setActiveTab] = useState("personal");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted:", formData);
    closeModal(); // Close modal after submission
  };
  const handlepaymentformsRedirect = () => {
    navigate("/momo-payment");
  };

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

    fetchCurrency();
    fetchUsage();
  }, []);

  // Handle dropdown change
  const handleUsageChange = (selected) => {
    setSelectedUsage(selected);
    console.log("Selected Vehicle Usage:", selected);
  };

  const handleCurrencyChange = (e) => {
    setSelectedOption(e.target.value); // Update selected currency option
    console.log("Selected Currency:", e.target.value);
  };
  const handleInputChange = (e) => {
    setInputValue(e.target.value); // Update the input field value
  };

  return (
    <>
      <nav className="bg-gray-800 py-3">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="inline-flex items-center">
              <img src={logo} alt="mojo-logo" className="w-20 h-auto" />
              <span className="text-[#94A3B8] text-[16px]">Insurance</span>
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <div className="text-[12px] font-medium text-gray-100 leading-[20.8px]">
              Motor Policy
            </div>
          </div>
        </div>
      </nav>
      <div className="flex flex-col w-[1440px] IT gap-2.5 px-10 py-[38px] relative bg-[#fbfdfe]">
        <div className="flex-col items-center gap-4 px-4 py-6 bg-[#ffffff] rounded-2xl border border-solid border-[#efede9] flex relative self-stretch w-full flex-[0_0_auto]">
          <div className="flex h-[204px] items-start gap-6 pt-0 pb-2 px-0 relative self-stretch w-full bg-[#f7f7f7] rounded-lg border border-solid border-[#f4f4f4]">
            <div className="gap-6 flex-1 grow flex flex-col items-start justify-center p-4 relative rounded-md">
              <div className="inline-flex flex-col items-center justify-center gap-6 p-2 relative flex-[0_0_auto] bg-[#f9f9f9] rounded">
                <div className="relative w-fit mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-Regular',Helvetica] font-normal text-gray-400 text-xs tracking-[0.18px] leading-3 whitespace-nowrap">
                  Personal Details
                </div>
              </div>

              <div className="flex-col items-start gap-2 flex relative self-stretch w-full flex-[0_0_auto]">
                <div className="flex self-stretch w-full items-start gap-1.5 relative flex-[0_0_auto]">
                  <div className="relative w-fit mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-Medium',Helvetica] font-medium text-mojoprimarydark-text text-xs tracking-[-0.12px] leading-[16.8px] whitespace-nowrap">
                    First Name:
                  </div>

                  <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
                    <div className="relative self-stretch mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold text-gray-600 text-xs tracking-[0.12px] leading-[16.8px]">
                      Godfred
                    </div>
                  </div>
                </div>

                <div className="flex self-stretch w-full items-start gap-1.5 relative flex-[0_0_auto]">
                  <div className="relative w-fit mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-Medium',Helvetica] font-medium text-mojoprimarydark-text text-xs tracking-[-0.12px] leading-[16.8px] whitespace-nowrap">
                    Last Name:
                  </div>

                  <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
                    <div className="relative self-stretch mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold text-gray-600 text-xs tracking-[0.12px] leading-[16.8px]">
                      Davidson
                    </div>
                  </div>
                </div>

                <div className="flex self-stretch w-full items-start gap-1.5 relative flex-[0_0_auto]">
                  <div className="relative w-fit mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-Medium',Helvetica] font-medium text-mojoprimarydark-text text-xs tracking-[-0.12px] leading-[16.8px] whitespace-nowrap">
                    Mobile Number:
                  </div>

                  <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
                    <div className="relative self-stretch mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold text-gray-600 text-xs tracking-[0.12px] leading-[16.8px]">
                      +233 205849417
                    </div>
                  </div>
                </div>

                <div className="flex self-stretch w-full items-start gap-1.5 relative flex-[0_0_auto]">
                  <div className="relative w-fit mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-Medium',Helvetica] font-medium text-mojoprimarydark-text text-xs tracking-[-0.12px] leading-[16.8px] whitespace-nowrap">
                    Email Address
                  </div>

                  <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
                    <div className="relative self-stretch mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold text-gray-600 text-xs tracking-[0.12px] leading-[16.8px]">
                      godfred.davidson@mojo-pay.com
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="w-[451px] gap-3 flex flex-col items-start justify-center p-4 relative rounded-md">
              <div className="inline-flex flex-col items-center justify-center gap-6 p-2 relative flex-[0_0_auto] bg-[#f9f9f9] rounded">
                <div className="relative w-fit mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-Regular',Helvetica] font-normal text-gray-400 text-xs tracking-[0.18px] leading-3 whitespace-nowrap">
                  Vehicle Details
                </div>
              </div>

              <div className="flex-col items-start gap-2 flex relative self-stretch w-full flex-[0_0_auto]">
                <div className="inline-flex items-start gap-1.5 relative flex-[0_0_auto]">
                  <div className="relative w-fit mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-Medium',Helvetica] font-medium text-mojoprimarydark-text text-xs tracking-[-0.12px] leading-[16.8px] whitespace-nowrap">
                    Usage:
                  </div>

                  <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
                    <div className="relative self-stretch mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold text-gray-600 text-xs tracking-[0.12px] leading-[16.8px]">
                      TAXI
                    </div>
                  </div>
                </div>

                <div className="inline-flex items-start gap-1.5 relative flex-[0_0_auto]">
                  <div className="relative w-fit mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-Medium',Helvetica] font-medium text-mojoprimarydark-text text-xs tracking-[-0.12px] leading-[16.8px] whitespace-nowrap">
                    Value of Vehicle:
                  </div>

                  <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
                    <div className="self-stretch mt-[-1.00px] text-gray-600 text-xs tracking-[0.12px] leading-[16.8px] relative [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold">
                      GBP 20,000
                    </div>
                  </div>
                </div>

                <div className="inline-flex items-start gap-1.5 relative flex-[0_0_auto]">
                  <div className="relative w-fit mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-Medium',Helvetica] font-medium text-mojoprimarydark-text text-xs tracking-[-0.12px] leading-[16.8px] whitespace-nowrap">
                    Cubic Capacity:
                  </div>

                  <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
                    <div className="relative self-stretch mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold text-gray-600 text-xs tracking-[0.12px] leading-[16.8px]">
                      {" "}
                      150
                    </div>
                  </div>
                </div>

                <div className="inline-flex items-start gap-1.5 relative flex-[0_0_auto]">
                  <div className="relative w-fit mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-Medium',Helvetica] font-medium text-mojoprimarydark-text text-xs tracking-[-0.12px] leading-[16.8px] whitespace-nowrap">
                    Registration Number:
                  </div>

                  <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
                    <div className="relative self-stretch mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold text-gray-600 text-xs tracking-[0.12px] leading-[16.8px]">
                      godfred.davidson@mojo-pay.com
                    </div>
                  </div>
                </div>

                <div className="inline-flex items-start gap-1.5 relative flex-[0_0_auto]">
                  <div className="relative w-fit mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-Medium',Helvetica] font-medium text-mojoprimarydark-text text-xs tracking-[-0.12px] leading-[16.8px] whitespace-nowrap">
                    Year of Manufacture:
                  </div>

                  <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
                    <div className="self-stretch [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold text-gray-600 text-xs tracking-[0.12px] leading-[16.8px] relative mt-[-1.00px]">
                      2024
                    </div>
                  </div>
                </div>

                <div className="inline-flex items-start gap-1.5 relative flex-[0_0_auto]">
                  <div className="relative w-fit mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-Medium',Helvetica] font-medium text-mojoprimarydark-text text-xs tracking-[-0.12px] leading-[16.8px] whitespace-nowrap">
                    Number of Seats:
                  </div>

                  <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
                    <div className="self-stretch [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold text-gray-600 text-xs tracking-[0.12px] leading-[16.8px] relative mt-[-1.00px]">
                      5
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="gap-3 flex-1 grow flex flex-col items-start justify-center p-4 relative rounded-md">
              <div className="inline-flex flex-col items-center justify-center gap-6 p-2 relative flex-[0_0_auto] bg-[#f9f9f9] rounded">
                <div className="relative w-fit mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-Regular',Helvetica] font-normal text-gray-400 text-xs tracking-[0.18px] leading-3 whitespace-nowrap">
                  Coverage
                </div>
              </div>

              <div className="flex-col items-start gap-2 flex relative self-stretch w-full flex-[0_0_auto]">
                <div className="flex self-stretch w-full items-start gap-1.5 relative flex-[0_0_auto]">
                  <div className="relative w-fit mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-Medium',Helvetica] font-medium text-mojoprimarydark-text text-xs tracking-[-0.12px] leading-[16.8px] whitespace-nowrap">
                    Cover Period:
                  </div>

                  <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
                    <div className="relative self-stretch mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold text-gray-600 text-xs tracking-[0.12px] leading-[16.8px]">
                      {" "}
                      FULL YEAR
                    </div>
                  </div>
                </div>

                <div className="flex self-stretch w-full items-start gap-1.5 relative flex-[0_0_auto]">
                  <div className="relative w-fit mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-Medium',Helvetica] font-medium text-mojoprimarydark-text text-xs tracking-[-0.12px] leading-[16.8px] whitespace-nowrap">
                    No Claim Discount:
                  </div>

                  <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
                    <div className="relative self-stretch mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold text-gray-600 text-xs tracking-[0.12px] leading-[16.8px]">
                      -
                    </div>
                  </div>
                </div>

                <div className="flex self-stretch w-full items-start gap-1.5 relative flex-[0_0_auto]">
                  <div className="relative w-fit mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-Medium',Helvetica] font-medium text-mojoprimarydark-text text-xs tracking-[-0.12px] leading-[16.8px] whitespace-nowrap">
                    TPPDL:
                  </div>

                  <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
                    <div className="self-stretch [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold text-gray-600 text-xs tracking-[0.12px] leading-[16.8px] relative mt-[-1.00px]">
                      6000
                    </div>
                  </div>
                </div>

                <div className="flex self-stretch w-full items-start gap-1.5 relative flex-[0_0_auto]">
                  <div className="relative w-fit mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-Medium',Helvetica] font-medium text-mojoprimarydark-text text-xs tracking-[-0.12px] leading-[16.8px] whitespace-nowrap">
                    Buy Back Excess:
                  </div>

                  <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
                    <div className="relative self-stretch mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold text-gray-600 text-xs tracking-[0.12px] leading-[16.8px]">
                      No
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex-col items-start gap-10 pt-4 pb-6 px-4 flex relative self-stretch w-full flex-[0_0_auto]">
            <header className="inline-flex items-center gap-4 relative flex-[0_0_auto] bg-transparent">
              <div className="relative w-fit mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-Bold',Helvetica] font-bold text-mojoprimarydark-text text-2xl tracking-[-0.36px] leading-[28.8px] whitespace-nowrap">
                Buy a premium
              </div>
            </header>

            <div className="items-start gap-10 flex relative self-stretch w-full flex-[0_0_auto]">
              <div className="flex flex-col items-start gap-6 pl-10 pr-6 py-6 relative flex-1 grow bg-[#f7f7f7] rounded border-t-2 [border-top-style:solid] border-mojoprimarydark-text">
                <div className="inline-flex flex-col items-start justify-center gap-3 relative flex-[0_0_auto]">
                  <img
                    className="relative w-[104px] h-10 object-cover"
                    alt="Text"
                    src={activa}
                  />

                  <div className="relative w-fit [font-family:'Plus_Jakarta_Sans-Medium',Helvetica] font-medium text-mojoprimarydark-text text-base text-center tracking-[0.24px] leading-[22.4px] whitespace-nowrap">
                    Activa International Insurance Ghana
                  </div>
                </div>

                <div className="flex flex-col items-start gap-3 relative self-stretch w-full flex-[0_0_auto]">
                  <div
                    onClick={handlepaymentformsRedirect}
                    className="flex items-center justify-between px-6 py-4 relative self-stretch w-full flex-[0_0_auto] bg-white rounded-lg shadow-elevated"
                  >
                    <div className="relative w-fit [font-family:'Plus_Jakarta_Sans-Regular',Helvetica] font-normal text-gray-600 text-xs tracking-[0.18px] leading-3 whitespace-nowrap">
                      THIRD PARTY
                    </div>

                    <div className="inline-flex items-center gap-1 relative flex-[0_0_auto]">
                      <div className="w-fit text-mojoprimarydark-text text-base tracking-[0.16px] leading-[22.4px] whitespace-nowrap relative [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold">
                        GHS
                      </div>

                      <div className="w-fit [font-family:'Plus_Jakarta_Sans-ExtraBold',Helvetica] font-extrabold text-mojoprimarydark-text text-xl tracking-[0.20px] leading-[28.0px] whitespace-nowrap relative mt-[-1.00px]">
                        1200
                      </div>
                    </div>
                  </div>

                  <div
                    onClick={handlepaymentformsRedirect}
                    className="flex items-center justify-between px-6 py-4 relative self-stretch w-full flex-[0_0_auto] bg-white rounded-lg shadow-elevated"
                  >
                    <p className="relative w-fit [font-family:'Plus_Jakarta_Sans-Regular',Helvetica] font-normal text-gray-600 text-xs tracking-[0.18px] leading-3 whitespace-nowrap">
                      THIRD PARTY, FIRE &amp; THEFT
                    </p>

                    <div className="inline-flex items-center gap-1 relative flex-[0_0_auto]">
                      <div className="w-fit text-mojoprimarydark-text text-base tracking-[0.16px] leading-[22.4px] whitespace-nowrap relative [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold">
                        GHS
                      </div>

                      <div className="w-fit [font-family:'Plus_Jakarta_Sans-ExtraBold',Helvetica] font-extrabold text-mojoprimarydark-text text-xl tracking-[0.20px] leading-[28.0px] whitespace-nowrap relative mt-[-1.00px]">
                        1200
                      </div>
                    </div>
                  </div>

                  <div
                    onClick={handlepaymentformsRedirect}
                    className="flex items-center justify-between px-6 py-4 relative self-stretch w-full flex-[0_0_auto] bg-white rounded-lg shadow-elevated"
                  >
                    <div className="relative w-fit [font-family:'Plus_Jakarta_Sans-Regular',Helvetica] font-normal text-slate-600 text-xs tracking-[0.18px] leading-3 whitespace-nowrap">
                      COMPREHENSIVE
                    </div>

                    <div className="inline-flex items-center gap-1 relative flex-[0_0_auto]">
                      <div className="w-fit text-mojoprimarydark-text text-base tracking-[0.16px] leading-[22.4px] whitespace-nowrap relative [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold">
                        GHS
                      </div>

                      <div className="w-fit [font-family:'Plus_Jakarta_Sans-ExtraBold',Helvetica] font-extrabold text-mojoprimarydark-text text-xl tracking-[0.20px] leading-[28.0px] whitespace-nowrap relative mt-[-1.00px]">
                        1200
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-start gap-6 pl-10 pr-6 py-6 relative flex-1 grow bg-[#f7f7f7] rounded border-t-2 [border-top-style:solid] border-mojoprimarydark-text">
                <div className="inline-flex flex-col items-start justify-center gap-3 relative flex-[0_0_auto]">
                  <div className="inline-flex items-center gap-5 p-3 relative flex-[0_0_auto] bg-[#f9f9f9] rounded-lg border border-solid border-gray-200">
                    <img
                      className="relative w-[104px] h-10 object-cover"
                      alt="Image"
                      src={done}
                    />
                  </div>

                  <div className="relative w-fit [font-family:'Plus_Jakarta_Sans-Medium',Helvetica] font-medium text-mojoprimarydark-text text-base text-center tracking-[0.24px] leading-[22.4px] whitespace-nowrap">
                    Donewell Insurance Company Limited
                  </div>
                </div>

                <div className="flex flex-col items-start gap-3 relative self-stretch w-full flex-[0_0_auto]">
                  <div className="flex items-center justify-between px-6 py-4 relative self-stretch w-full flex-[0_0_auto] bg-white rounded-lg shadow-elevated">
                    <div className="relative w-fit [font-family:'Plus_Jakarta_Sans-Regular',Helvetica] font-normal text-gray-600 text-xs tracking-[0.18px] leading-3 whitespace-nowrap">
                      THIRD PARTY
                    </div>

                    <div className="inline-flex items-center gap-1 relative flex-[0_0_auto]">
                      <div className="w-fit text-mojoprimarydark-text text-base tracking-[0.16px] leading-[22.4px] whitespace-nowrap relative [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold">
                        GHS
                      </div>

                      <div className="w-fit [font-family:'Plus_Jakarta_Sans-ExtraBold',Helvetica] font-extrabold text-mojoprimarydark-text text-xl tracking-[0.20px] leading-[28.0px] whitespace-nowrap relative mt-[-1.00px]">
                        1200
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between px-6 py-4 relative self-stretch w-full flex-[0_0_auto] bg-white rounded-lg shadow-elevated">
                    <p className="relative w-fit [font-family:'Plus_Jakarta_Sans-Regular',Helvetica] font-normal text-gray-600 text-xs tracking-[0.18px] leading-3 whitespace-nowrap">
                      THIRD PARTY, FIRE &amp; THEFT
                    </p>

                    <div className="inline-flex items-center gap-1 relative flex-[0_0_auto]">
                      <div className="w-fit text-mojoprimarydark-text text-base tracking-[0.16px] leading-[22.4px] whitespace-nowrap relative [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold">
                        GHS
                      </div>

                      <div className="relative w-fit mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-ExtraBold',Helvetica] font-extrabold text-mojoprimarydark-text text-xl tracking-[0.20px] leading-[28.0px] whitespace-nowrap">
                        18,000
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between px-6 py-4 relative self-stretch w-full flex-[0_0_auto] bg-white rounded-lg shadow-elevated">
                    <div className="relative w-fit [font-family:'Plus_Jakarta_Sans-Regular',Helvetica] font-normal text-slate-600 text-xs tracking-[0.18px] leading-3 whitespace-nowrap">
                      COMPREHENSIVE
                    </div>

                    <div className="inline-flex items-center gap-1 relative flex-[0_0_auto]">
                      <div className="w-fit text-mojoprimarydark-text text-base tracking-[0.16px] leading-[22.4px] whitespace-nowrap relative [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold">
                        GHS
                      </div>

                      <div className="w-fit [font-family:'Plus_Jakarta_Sans-ExtraBold',Helvetica] font-extrabold text-mojoprimarydark-text text-xl tracking-[0.20px] leading-[28.0px] whitespace-nowrap relative mt-[-1.00px]">
                        1200
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-start gap-6 pl-10 pr-6 py-6 relative flex-1 grow bg-[#f7f7f7] rounded border-t-2 [border-top-style:solid] border-mojoprimarydark-text">
                <div className="inline-flex flex-col items-start justify-center gap-3 relative flex-[0_0_auto]">
                  <div className="inline-flex items-center gap-5 p-3 relative flex-[0_0_auto] bg-[#f9f9f9] rounded-lg border border-solid border-gray-200">
                    <img
                      className="relative w-[104px] h-10 object-cover"
                      alt="Image"
                      src={enter}
                    />
                  </div>

                  <div className="relative w-fit [font-family:'Plus_Jakarta_Sans-Medium',Helvetica] font-medium text-mojoprimarydark-text text-base text-center tracking-[0.24px] leading-[22.4px] whitespace-nowrap">
                    Enterprise Insurance Ghana
                  </div>
                </div>

                <div className="flex flex-col items-start gap-3 relative self-stretch w-full flex-[0_0_auto]">
                  <div className="flex items-center justify-between px-6 py-4 relative self-stretch w-full flex-[0_0_auto] bg-white rounded-lg shadow-elevated">
                    <div className="relative w-fit [font-family:'Plus_Jakarta_Sans-Regular',Helvetica] font-normal text-gray-600 text-xs tracking-[0.18px] leading-3 whitespace-nowrap">
                      THIRD PARTY
                    </div>

                    <div className="inline-flex items-center gap-1 relative flex-[0_0_auto]">
                      <div className="w-fit text-mojoprimarydark-text text-base tracking-[0.16px] leading-[22.4px] whitespace-nowrap relative [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold">
                        GHS
                      </div>

                      <div className="w-fit [font-family:'Plus_Jakarta_Sans-ExtraBold',Helvetica] font-extrabold text-mojoprimarydark-text text-xl tracking-[0.20px] leading-[28.0px] whitespace-nowrap relative mt-[-1.00px]">
                        1200
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between px-6 py-4 relative self-stretch w-full flex-[0_0_auto] bg-white rounded-lg shadow-elevated">
                    <p className="relative w-fit [font-family:'Plus_Jakarta_Sans-Regular',Helvetica] font-normal text-gray-600 text-xs tracking-[0.18px] leading-3 whitespace-nowrap">
                      THIRD PARTY, FIRE &amp; THEFT
                    </p>

                    <div className="inline-flex items-center gap-1 relative flex-[0_0_auto]">
                      <div className="w-fit text-mojoprimarydark-text text-base tracking-[0.16px] leading-[22.4px] whitespace-nowrap relative [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold">
                        GHS
                      </div>

                      <div className="w-fit [font-family:'Plus_Jakarta_Sans-ExtraBold',Helvetica] font-extrabold text-mojoprimarydark-text text-xl tracking-[0.20px] leading-[28.0px] whitespace-nowrap relative mt-[-1.00px]">
                        1200
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between px-6 py-4 relative self-stretch w-full flex-[0_0_auto] bg-white rounded-lg shadow-elevated">
                    <div className="relative w-fit [font-family:'Plus_Jakarta_Sans-Regular',Helvetica] font-normal text-slate-600 text-xs tracking-[0.18px] leading-3 whitespace-nowrap">
                      COMPREHENSIVE
                    </div>

                    <div className="inline-flex items-center gap-1 relative flex-[0_0_auto]">
                      <div className="w-fit text-mojoprimarydark-text text-base tracking-[0.16px] leading-[22.4px] whitespace-nowrap relative [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold">
                        GHS
                      </div>

                      <div className="w-fit [font-family:'Plus_Jakarta_Sans-ExtraBold',Helvetica] font-extrabold text-mojoprimarydark-text text-xl tracking-[0.20px] leading-[28.0px] whitespace-nowrap relative mt-[-1.00px]">
                        1200
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="items-start gap-10 flex relative self-stretch w-full flex-[0_0_auto]">
              <div className="flex flex-col items-start gap-6 pl-10 pr-6 py-6 relative flex-1 grow bg-[#f7f7f7] rounded border-t-2 [border-top-style:solid] border-mojoprimarydark-text">
                <div className="inline-flex flex-col items-start justify-center gap-3 relative flex-[0_0_auto]">
                  <div className="inline-flex items-center gap-5 p-3 relative flex-[0_0_auto] bg-[#f9f9f9] rounded-lg border border-solid border-gray-200">
                    <img
                      className="relative w-[104px] h-10 object-cover"
                      alt="Image"
                      src={ghana}
                    />
                  </div>

                  <div className="relative w-fit [font-family:'Plus_Jakarta_Sans-Medium',Helvetica] font-medium text-mojoprimarydark-text text-base text-center tracking-[0.24px] leading-[22.4px] whitespace-nowrap">
                    Ghana Union Assurance
                  </div>
                </div>

                <div className="flex flex-col items-start gap-3 relative self-stretch w-full flex-[0_0_auto]">
                  <div className="flex items-center justify-between px-6 py-4 relative self-stretch w-full flex-[0_0_auto] bg-white rounded-lg shadow-elevated">
                    <div className="relative w-fit [font-family:'Plus_Jakarta_Sans-Regular',Helvetica] font-normal text-gray-600 text-xs tracking-[0.18px] leading-3 whitespace-nowrap">
                      THIRD PARTY
                    </div>

                    <div className="inline-flex items-center gap-1 relative flex-[0_0_auto]">
                      <div className="w-fit text-mojoprimarydark-text text-base tracking-[0.16px] leading-[22.4px] whitespace-nowrap relative [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold">
                        GHS
                      </div>

                      <div className="w-fit [font-family:'Plus_Jakarta_Sans-ExtraBold',Helvetica] font-extrabold text-mojoprimarydark-text text-xl tracking-[0.20px] leading-[28.0px] whitespace-nowrap relative mt-[-1.00px]">
                        1200
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between px-6 py-4 relative self-stretch w-full flex-[0_0_auto] bg-white rounded-lg shadow-elevated">
                    <p className="relative w-fit [font-family:'Plus_Jakarta_Sans-Regular',Helvetica] font-normal text-gray-600 text-xs tracking-[0.18px] leading-3 whitespace-nowrap">
                      THIRD PARTY, FIRE &amp; THEFT
                    </p>

                    <div className="inline-flex items-center gap-1 relative flex-[0_0_auto]">
                      <div className="w-fit text-mojoprimarydark-text text-base tracking-[0.16px] leading-[22.4px] whitespace-nowrap relative [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold">
                        GHS
                      </div>

                      <div className="w-fit [font-family:'Plus_Jakarta_Sans-ExtraBold',Helvetica] font-extrabold text-mojoprimarydark-text text-xl tracking-[0.20px] leading-[28.0px] whitespace-nowrap relative mt-[-1.00px]">
                        1200
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between px-6 py-4 relative self-stretch w-full flex-[0_0_auto] bg-white rounded-lg shadow-elevated">
                    <div className="relative w-fit [font-family:'Plus_Jakarta_Sans-Regular',Helvetica] font-normal text-slate-600 text-xs tracking-[0.18px] leading-3 whitespace-nowrap">
                      COMPREHENSIVE
                    </div>

                    <div className="inline-flex items-center gap-1 relative flex-[0_0_auto]">
                      <div className="w-fit text-mojoprimarydark-text text-base tracking-[0.16px] leading-[22.4px] whitespace-nowrap relative [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold">
                        GHS
                      </div>

                      <div className="w-fit [font-family:'Plus_Jakarta_Sans-ExtraBold',Helvetica] font-extrabold text-mojoprimarydark-text text-xl tracking-[0.20px] leading-[28.0px] whitespace-nowrap relative mt-[-1.00px]">
                        1200
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-start gap-6 pl-10 pr-6 py-6 relative flex-1 grow bg-[#f7f7f7] rounded border-t-2 [border-top-style:solid] border-mojoprimarydark-text">
                <div className="inline-flex flex-col items-start justify-center gap-3 relative flex-[0_0_auto]">
                  <div className="inline-flex items-center gap-5 p-3 relative flex-[0_0_auto] bg-[#f9f9f9] rounded-lg border border-solid border-gray-200">
                    <img
                      className="relative w-[104px] h-10 object-cover"
                      alt="Image"
                      src={holland}
                    />
                  </div>

                  <div className="relative w-fit [font-family:'Plus_Jakarta_Sans-Medium',Helvetica] font-medium text-mojoprimarydark-text text-base text-center tracking-[0.24px] leading-[22.4px] whitespace-nowrap">
                    Hollard Ghana
                  </div>
                </div>

                <div className="flex flex-col items-start gap-3 relative self-stretch w-full flex-[0_0_auto]">
                  <div className="flex items-center justify-between px-6 py-4 relative self-stretch w-full flex-[0_0_auto] bg-white rounded-lg shadow-elevated">
                    <div className="relative w-fit [font-family:'Plus_Jakarta_Sans-Regular',Helvetica] font-normal text-gray-600 text-xs tracking-[0.18px] leading-3 whitespace-nowrap">
                      THIRD PARTY
                    </div>

                    <div className="inline-flex items-center gap-1 relative flex-[0_0_auto]">
                      <div className="w-fit text-mojoprimarydark-text text-base tracking-[0.16px] leading-[22.4px] whitespace-nowrap relative [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold">
                        GHS
                      </div>

                      <div className="w-fit [font-family:'Plus_Jakarta_Sans-ExtraBold',Helvetica] font-extrabold text-mojoprimarydark-text text-xl tracking-[0.20px] leading-[28.0px] whitespace-nowrap relative mt-[-1.00px]">
                        1200
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between px-6 py-4 relative self-stretch w-full flex-[0_0_auto] bg-white rounded-lg shadow-elevated">
                    <p className="relative w-fit [font-family:'Plus_Jakarta_Sans-Regular',Helvetica] font-normal text-gray-600 text-xs tracking-[0.18px] leading-3 whitespace-nowrap">
                      THIRD PARTY, FIRE &amp; THEFT
                    </p>

                    <div className="inline-flex items-center gap-1 relative flex-[0_0_auto]">
                      <div className="w-fit text-mojoprimarydark-text text-base tracking-[0.16px] leading-[22.4px] whitespace-nowrap relative [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold">
                        GHS
                      </div>

                      <div className="w-fit [font-family:'Plus_Jakarta_Sans-ExtraBold',Helvetica] font-extrabold text-mojoprimarydark-text text-xl tracking-[0.20px] leading-[28.0px] whitespace-nowrap relative mt-[-1.00px]">
                        1200
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between px-6 py-4 relative self-stretch w-full flex-[0_0_auto] bg-white rounded-lg shadow-elevated">
                    <div className="relative w-fit [font-family:'Plus_Jakarta_Sans-Regular',Helvetica] font-normal text-slate-600 text-xs tracking-[0.18px] leading-3 whitespace-nowrap">
                      COMPREHENSIVE
                    </div>

                    <div className="inline-flex items-center gap-1 relative flex-[0_0_auto]">
                      <div className="w-fit text-mojoprimarydark-text text-base tracking-[0.16px] leading-[22.4px] whitespace-nowrap relative [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold">
                        GHS
                      </div>

                      <div className="w-fit [font-family:'Plus_Jakarta_Sans-ExtraBold',Helvetica] font-extrabold text-mojoprimarydark-text text-xl tracking-[0.20px] leading-[28.0px] whitespace-nowrap relative mt-[-1.00px]">
                        1200
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-start gap-6 pl-10 pr-6 py-6 relative flex-1 grow bg-[#f7f7f7] rounded border-t-2 [border-top-style:solid] border-mojoprimarydark-text">
                <div className="inline-flex flex-col items-start justify-center gap-3 relative flex-[0_0_auto]">
                  <div className="inline-flex items-center gap-5 p-3 relative flex-[0_0_auto] bg-[#f9f9f9] rounded-lg border border-solid border-gray-200">
                    <img
                      className="relative w-[104px] h-10 object-cover"
                      alt="Image"
                      src={salm}
                    />
                  </div>

                  <div className="relative w-fit [font-family:'Plus_Jakarta_Sans-Medium',Helvetica] font-medium text-mojoprimarydark-text text-base text-center tracking-[0.24px] leading-[22.4px] whitespace-nowrap">
                    Sanlam Insurance
                  </div>
                </div>

                <div className="flex flex-col items-start gap-3 relative self-stretch w-full flex-[0_0_auto]">
                  <div className="flex items-center justify-between px-6 py-4 relative self-stretch w-full flex-[0_0_auto] bg-white rounded-lg shadow-elevated">
                    <div className="relative w-fit [font-family:'Plus_Jakarta_Sans-Regular',Helvetica] font-normal text-gray-600 text-xs tracking-[0.18px] leading-3 whitespace-nowrap">
                      THIRD PARTY
                    </div>

                    <div className="inline-flex items-center gap-1 relative flex-[0_0_auto]">
                      <div className="w-fit text-mojoprimarydark-text text-base tracking-[0.16px] leading-[22.4px] whitespace-nowrap relative [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold">
                        GHS
                      </div>

                      <div className="w-fit [font-family:'Plus_Jakarta_Sans-ExtraBold',Helvetica] font-extrabold text-mojoprimarydark-text text-xl tracking-[0.20px] leading-[28.0px] whitespace-nowrap relative mt-[-1.00px]">
                        1200
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between px-6 py-4 relative self-stretch w-full flex-[0_0_auto] bg-white rounded-lg shadow-elevated">
                    <p className="relative w-fit [font-family:'Plus_Jakarta_Sans-Regular',Helvetica] font-normal text-gray-600 text-xs tracking-[0.18px] leading-3 whitespace-nowrap">
                      THIRD PARTY, FIRE &amp; THEFT
                    </p>

                    <div className="inline-flex items-center gap-1 relative flex-[0_0_auto]">
                      <div className="w-fit text-mojoprimarydark-text text-base tracking-[0.16px] leading-[22.4px] whitespace-nowrap relative [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold">
                        GHS
                      </div>

                      <div className="w-fit [font-family:'Plus_Jakarta_Sans-ExtraBold',Helvetica] font-extrabold text-mojoprimarydark-text text-xl tracking-[0.20px] leading-[28.0px] whitespace-nowrap relative mt-[-1.00px]">
                        1200
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between px-6 py-4 relative self-stretch w-full flex-[0_0_auto] bg-white rounded-lg shadow-elevated">
                    <div className="relative w-fit [font-family:'Plus_Jakarta_Sans-Regular',Helvetica] font-normal text-slate-600 text-xs tracking-[0.18px] leading-3 whitespace-nowrap">
                      COMPREHENSIVE
                    </div>

                    <div className="inline-flex items-center gap-1 relative flex-[0_0_auto]">
                      <div className="w-fit text-mojoprimarydark-text text-base tracking-[0.16px] leading-[22.4px] whitespace-nowrap relative [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold">
                        GHS
                      </div>

                      <div className="w-fit [font-family:'Plus_Jakarta_Sans-ExtraBold',Helvetica] font-extrabold text-mojoprimarydark-text text-xl tracking-[0.20px] leading-[28.0px] whitespace-nowrap relative mt-[-1.00px]">
                        1200
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="items-start gap-10 flex relative self-stretch w-full flex-[0_0_auto]">
              <div className="flex flex-col items-start gap-6 pl-10 pr-6 py-6 relative flex-1 grow bg-[#f7f7f7] rounded border-t-2 [border-top-style:solid] border-mojoprimarydark-text">
                <div className="inline-flex flex-col items-start justify-center gap-3 relative flex-[0_0_auto]">
                  <div className="inline-flex items-center gap-5 p-3 relative flex-[0_0_auto] bg-[#f9f9f9] rounded-lg border border-solid border-gray-200">
                    <img
                      className="relative w-[104px] h-10 object-cover"
                      alt="Image"
                      src={star}
                    />
                  </div>

                  <div className="relative w-fit [font-family:'Plus_Jakarta_Sans-Medium',Helvetica] font-medium text-mojoprimarydark-text text-base text-center tracking-[0.24px] leading-[22.4px] whitespace-nowrap">
                    Star Assurance Ghana
                  </div>
                </div>

                <div className="flex flex-col items-start gap-3 relative self-stretch w-full flex-[0_0_auto]">
                  <div className="flex items-center justify-between px-6 py-4 relative self-stretch w-full flex-[0_0_auto] bg-white rounded-lg shadow-elevated">
                    <div className="relative w-fit [font-family:'Plus_Jakarta_Sans-Regular',Helvetica] font-normal text-gray-600 text-xs tracking-[0.18px] leading-3 whitespace-nowrap">
                      THIRD PARTY
                    </div>

                    <div className="inline-flex items-center gap-1 relative flex-[0_0_auto]">
                      <div className="w-fit text-mojoprimarydark-text text-base tracking-[0.16px] leading-[22.4px] whitespace-nowrap relative [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold">
                        GHS
                      </div>

                      <div className="w-fit [font-family:'Plus_Jakarta_Sans-ExtraBold',Helvetica] font-extrabold text-mojoprimarydark-text text-xl tracking-[0.20px] leading-[28.0px] whitespace-nowrap relative mt-[-1.00px]">
                        1200
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between px-6 py-4 relative self-stretch w-full flex-[0_0_auto] bg-white rounded-lg shadow-elevated">
                    <p className="relative w-fit [font-family:'Plus_Jakarta_Sans-Regular',Helvetica] font-normal text-gray-600 text-xs tracking-[0.18px] leading-3 whitespace-nowrap">
                      THIRD PARTY, FIRE &amp; THEFT
                    </p>

                    <div className="inline-flex items-center gap-1 relative flex-[0_0_auto]">
                      <div className="w-fit text-mojoprimarydark-text text-base tracking-[0.16px] leading-[22.4px] whitespace-nowrap relative [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold">
                        GHS
                      </div>

                      <div className="w-fit [font-family:'Plus_Jakarta_Sans-ExtraBold',Helvetica] font-extrabold text-mojoprimarydark-text text-xl tracking-[0.20px] leading-[28.0px] whitespace-nowrap relative mt-[-1.00px]">
                        1200
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between px-6 py-4 relative self-stretch w-full flex-[0_0_auto] bg-white rounded-lg shadow-elevated">
                    <div className="relative w-fit [font-family:'Plus_Jakarta_Sans-Regular',Helvetica] font-normal text-slate-600 text-xs tracking-[0.18px] leading-3 whitespace-nowrap">
                      COMPREHENSIVE
                    </div>

                    <div className="inline-flex items-center gap-1 relative flex-[0_0_auto]">
                      <div className="w-fit text-mojoprimarydark-text text-base tracking-[0.16px] leading-[22.4px] whitespace-nowrap relative [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold">
                        GHS
                      </div>

                      <div className="w-fit [font-family:'Plus_Jakarta_Sans-ExtraBold',Helvetica] font-extrabold text-mojoprimarydark-text text-xl tracking-[0.20px] leading-[28.0px] whitespace-nowrap relative mt-[-1.00px]">
                        1200
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-start gap-6 pl-10 pr-6 py-6 relative flex-1 grow bg-[#f7f7f7] rounded border-t-2 [border-top-style:solid] border-mojoprimarydark-text">
                <div className="inline-flex flex-col items-start justify-center gap-3 relative flex-[0_0_auto]">
                  <div className="inline-flex items-center gap-5 p-3 relative flex-[0_0_auto] bg-[#f9f9f9] rounded-lg border border-solid border-gray-200">
                    <img
                      className="relative w-[104px] h-10 object-cover"
                      alt="Image"
                      src={sunu}
                    />
                  </div>

                  <div className="relative w-fit [font-family:'Plus_Jakarta_Sans-Medium',Helvetica] font-medium text-mojoprimarydark-text text-base text-center tracking-[0.24px] leading-[22.4px] whitespace-nowrap">
                    Sunu Assurances Ghana
                  </div>
                </div>

                <div className="flex flex-col items-start gap-3 relative self-stretch w-full flex-[0_0_auto]">
                  <div className="flex items-center justify-between px-6 py-4 relative self-stretch w-full flex-[0_0_auto] bg-white rounded-lg shadow-elevated">
                    <div className="relative w-fit [font-family:'Plus_Jakarta_Sans-Regular',Helvetica] font-normal text-gray-600 text-xs tracking-[0.18px] leading-3 whitespace-nowrap">
                      THIRD PARTY
                    </div>

                    <div className="inline-flex items-center gap-1 relative flex-[0_0_auto]">
                      <div className="w-fit text-mojoprimarydark-text text-base tracking-[0.16px] leading-[22.4px] whitespace-nowrap relative [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold">
                        GHS
                      </div>

                      <div className="w-fit [font-family:'Plus_Jakarta_Sans-ExtraBold',Helvetica] font-extrabold text-mojoprimarydark-text text-xl tracking-[0.20px] leading-[28.0px] whitespace-nowrap relative mt-[-1.00px]">
                        1200
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between px-6 py-4 relative self-stretch w-full flex-[0_0_auto] bg-white rounded-lg shadow-elevated">
                    <p className="relative w-fit [font-family:'Plus_Jakarta_Sans-Regular',Helvetica] font-normal text-gray-600 text-xs tracking-[0.18px] leading-3 whitespace-nowrap">
                      THIRD PARTY, FIRE &amp; THEFT
                    </p>

                    <div className="inline-flex items-center gap-1 relative flex-[0_0_auto]">
                      <div className="w-fit text-mojoprimarydark-text text-base tracking-[0.16px] leading-[22.4px] whitespace-nowrap relative [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold">
                        GHS
                      </div>

                      <div className="w-fit [font-family:'Plus_Jakarta_Sans-ExtraBold',Helvetica] font-extrabold text-mojoprimarydark-text text-xl tracking-[0.20px] leading-[28.0px] whitespace-nowrap relative mt-[-1.00px]">
                        1200
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between px-6 py-4 relative self-stretch w-full flex-[0_0_auto] bg-white rounded-lg shadow-elevated">
                    <div className="relative w-fit [font-family:'Plus_Jakarta_Sans-Regular',Helvetica] font-normal text-slate-600 text-xs tracking-[0.18px] leading-3 whitespace-nowrap">
                      COMPREHENSIVE
                    </div>

                    <div className="inline-flex items-center gap-1 relative flex-[0_0_auto]">
                      <div className="w-fit text-mojoprimarydark-text text-base tracking-[0.16px] leading-[22.4px] whitespace-nowrap relative [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold">
                        GHS
                      </div>

                      <div className="w-fit [font-family:'Plus_Jakarta_Sans-ExtraBold',Helvetica] font-extrabold text-mojoprimarydark-text text-xl tracking-[0.20px] leading-[28.0px] whitespace-nowrap relative mt-[-1.00px]">
                        1200
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-start gap-6 pl-10 pr-6 py-6 relative flex-1 grow bg-[#f7f7f7] rounded border-t-2 [border-top-style:solid] border-mojoprimarydark-text">
                <div className="inline-flex flex-col items-start justify-center gap-3 relative flex-[0_0_auto]">
                  <div className="inline-flex items-center gap-5 p-3 relative flex-[0_0_auto] bg-[#f9f9f9] rounded-lg border border-solid border-gray-200">
                    <img
                      className="relative w-[104px] h-10 object-cover"
                      alt="Image"
                      src={vangurd}
                    />
                  </div>

                  <div className="relative w-fit [font-family:'Plus_Jakarta_Sans-Medium',Helvetica] font-medium text-mojoprimarydark-text text-base text-center tracking-[0.24px] leading-[22.4px] whitespace-nowrap">
                    Vanguard Assurance Company Limited
                  </div>
                </div>

                <div className="flex flex-col items-start gap-3 relative self-stretch w-full flex-[0_0_auto]">
                  <div className="flex items-center justify-between px-6 py-4 relative self-stretch w-full flex-[0_0_auto] bg-white rounded-lg shadow-elevated">
                    <div className="relative w-fit [font-family:'Plus_Jakarta_Sans-Regular',Helvetica] font-normal text-gray-600 text-xs tracking-[0.18px] leading-3 whitespace-nowrap">
                      THIRD PARTY
                    </div>

                    <div className="inline-flex items-center gap-1 relative flex-[0_0_auto]">
                      <div className="w-fit text-mojoprimarydark-text text-base tracking-[0.16px] leading-[22.4px] whitespace-nowrap relative [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold">
                        GHS
                      </div>

                      <div className="w-fit [font-family:'Plus_Jakarta_Sans-ExtraBold',Helvetica] font-extrabold text-mojoprimarydark-text text-xl tracking-[0.20px] leading-[28.0px] whitespace-nowrap relative mt-[-1.00px]">
                        1200
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between px-6 py-4 relative self-stretch w-full flex-[0_0_auto] bg-white rounded-lg shadow-elevated">
                    <p className="relative w-fit [font-family:'Plus_Jakarta_Sans-Regular',Helvetica] font-normal text-gray-600 text-xs tracking-[0.18px] leading-3 whitespace-nowrap">
                      THIRD PARTY, FIRE &amp; THEFT
                    </p>

                    <div className="inline-flex items-center gap-1 relative flex-[0_0_auto]">
                      <div className="w-fit text-mojoprimarydark-text text-base tracking-[0.16px] leading-[22.4px] whitespace-nowrap relative [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold">
                        GHS
                      </div>

                      <div className="w-fit [font-family:'Plus_Jakarta_Sans-ExtraBold',Helvetica] font-extrabold text-mojoprimarydark-text text-xl tracking-[0.20px] leading-[28.0px] whitespace-nowrap relative mt-[-1.00px]">
                        1200
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between px-6 py-4 relative self-stretch w-full flex-[0_0_auto] bg-white rounded-lg shadow-elevated">
                    <div className="relative w-fit [font-family:'Plus_Jakarta_Sans-Regular',Helvetica] font-normal text-slate-600 text-xs tracking-[0.18px] leading-3 whitespace-nowrap">
                      COMPREHENSIVE
                    </div>

                    <div className="inline-flex items-center gap-1 relative flex-[0_0_auto]">
                      <div className="w-fit text-mojoprimarydark-text text-base tracking-[0.16px] leading-[22.4px] whitespace-nowrap relative [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold">
                        GHS
                      </div>

                      <div className="w-fit [font-family:'Plus_Jakarta_Sans-ExtraBold',Helvetica] font-extrabold text-mojoprimarydark-text text-xl tracking-[0.20px] leading-[28.0px] whitespace-nowrap relative mt-[-1.00px]">
                        1200
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="inline-flex items-center justify-center gap-2 px-6 py-4 relative flex-[0_0_auto] rounded-[14px]">
            <button className="all-[unset] box-border relative w-fit mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold text-mojoprimarydark-text text-lg text-center tracking-[-0.18px] leading-[27px] whitespace-nowrap">
              Buy later
            </button>
          </div>

          <div
            onClick={openModal}
            className="inline-flex items-center justify-center gap-2 px-4 py-3 absolute top-[184px] left-[1190px] bg-[#212121] rounded-3xl shadow-elevated"
          >
            <div className="relative w-fit mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold text-[#ffffff] text-sm text-center tracking-[-0.14px] leading-[14px] whitespace-nowrap">
              Change Quote
            </div>
          </div>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-transparent bg-opacity-40 backdrop-blur-sm">
          <div className="flex flex-col items-center gap-4 px-4 py-8 relative bg-[#ffffff] border border-solid border-[#efede9]">
            <header className="flex flex-col items-center justify-center gap-3 relative self-stretch w-full flex-[0_0_auto] bg-transparent">
              <div className="relative w-fit mt-[-1.00px] [font-family: 'Plus_Jakarta_Sans-Bold', helvetica] font-bold text-[#000000] text-2xl text-center tracking-[-0.36px] leading-[28.8px] whitespace-nowrap">
                Motor Insurance Quote
              </div>
              <div className="flex items-start gap-3 pz-3 py-2 relative self-stretch w-full flex-[0_0_auto]">
                <div
                  className={`cursor-pointer flex items-start gap-3 px-3 py-3.5 flex-1 grow rounded-x1 ${
                    activeTab === "personal" ? "bg-gray-100" : ""
                  }`}
                  onClick={() => setActiveTab("personal")}
                >
                  <div className="text-sm font-medium text-[#000000] text-center">
                    Personal Details
                  </div>
                </div>
                <div
                  className={`cursor-pointer flex items-start gap-3 px-3 py-3.5 flex-1 grow rounded-x1 ${
                    activeTab === "vehicle" ? "bg-gray-100" : ""
                  }`}
                  onClick={() => setActiveTab("vehicle")}
                >
                  <div className="text-sm font-medium text-[#000000] text-center">
                    Vehicle Details
                  </div>
                </div>
                <div
                  className={`cursor-pointer flex items-start gap-3 px-3 py-3.5 flex-1 grow rounded-x1 ${
                    activeTab === "coverage" ? "bg-gray-100" : ""
                  }`}
                  onClick={() => setActiveTab("coverage")}
                >
                  <div className="text-sm font-medium text-[#000000] text-center">
                    Coverage
                  </div>
                </div>
              </div>
            </header>
            {activeTab === "personal" && (
              <div className="items-start gap-6 p-4 border border-solid border-[#f4f4f4] flex flex-col justify-center relative self-stretch w--full flex-[0_0_auto] rounded-r-md">
                <div className="inline-lex flex-col items-center justify-center gap-6 px-3 py-4 relative flex-[0_0_auto] bg-[#f9f9f9] rounded">
                  <div className="relative w-fit mt-[-1.00px] [font-family: 'Plus_Jakarta_Sans-Regular', helvetica] font-normal text-gray-400 text-sm tracking-[0.21px] leading-[14px] whitespace-nowrap ">
                    Personal Details
                  </div>
                </div>
                <div className="item-end gap-4 p-3 flex flex-col justify-center relative self-stretch w-full flex-[0_0_auto] rounded-md">
                  <div className="flex items-start gap-4 relative w-full flex-wrap">
                    {/* First Column: Value of vehicle */}
                    <div className="flex-col flex-1 grow flex relative">
                      <div className="flex flex-col items-start gap-1.5 w-full">
                        <div className="flex items-center gap-2 w-full">
                          <p className="w-fit mt-[-1.00px] font-medium text-sm leading-[19.6px] whitespace-nowrap">
                            <span className="text-[#212121]">First Name</span>
                            <span className="text-[#f04437]">*</span>
                          </p>
                        </div>

                        <div className="flex items-center rounded-lg w-full">
                          <input
                            type="text"
                            placeholder="First Name"
                            className="w-full pl-10 pr-4 py-2 text-base text-gray-900 bg-white border border-gray-300 rounded-lg focus:outline-none "
                          />
                        </div>
                      </div>
                    </div>

                    {/* Second Column: Cubic Capacity (CC) */}
                    <div className="flex-col flex-1 grow flex relative">
                      <div className="flex items-center gap-2 w-full">
                        <p className="w-fit mt-[-1.00px] font-medium text-sm leading-[19.6px] whitespace-nowrap">
                          <span className="text-[#212121]">Last Name</span>
                          <span className="text-[#f04437]">*</span>
                        </p>
                      </div>

                      <div className="mt-1">
                        <div className="relative">
                          <input
                            type="text"
                            placeholder="Last Name"
                            className="w-full pl-10 pr-4 py-2 text-base text-gray-900 bg-white border border-gray-300 rounded-lg focus:outline-none "
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="self-stretch w-full flex-[0_0_auto] flex flex-col items-start relative">
                    <div className="gap-1.5 self-stretch w-full flex-[0_0_auto] flex flex-col items-start relative">
                      <div className="flex flex-col items-start gap-1.5 relative self-stretch w-full flex-[0_0_auto]">
                        <div className="flex items-center gap-2 relative self-stretch w-full flex-[0_0_auto]">
                          <p className="w-fit mt-[-1.00px] font-medium text-sm leading-[19.6px] whitespace-nowrap">
                            <span className="text-[#212121]">Phone Number</span>

                            <span className="text-[#f04437]">*</span>
                          </p>
                        </div>

                        <div className="relative w-full">
                          <Phone
                            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                            size={20}
                          />
                          <input
                            type="text"
                            placeholder="+233xxxxxxxx"
                            className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="self-stretch w-full flex-[0_0_auto] flex flex-col items-start relative">
                    <div className="gap-1.5 self-stretch w-full flex-[0_0_auto] flex flex-col items-start relative">
                      <div className="flex flex-col items-start gap-1.5 relative self-stretch w-full flex-[0_0_auto]">
                        <div className="flex items-center gap-2 relative self-stretch w-full flex-[0_0_auto]">
                          <p className="w-fit mt-[-1.00px] font-medium text-sm leading-[19.6px] whitespace-nowrap">
                            <span className="text-[#212121]">
                              Email Address
                            </span>

                            <span className="text-[#f04437]">*</span>
                          </p>
                        </div>

                        <div className="relative w-full">
                          <Mail
                            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                            size={20}
                          />
                          <input
                            type="text"
                            placeholder="Enter your email"
                            className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:border-gray-300 focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            {activeTab === "vehicle" && (
              <div className="items-start gap-6 p-4 border border-solid border-[#f4f4f4] flex flex-col justify-center relative self-stretch w--full flex-[0_0_auto] rounded-r-md">
                <div className="inline-lex flex-col items-center justify-center gap-6 px-3 py-4 relative flex-[0_0_auto] bg-[#f9f9f9] rounded">
                  <div className="relative w-fit mt-[-1.00px] [font-family: 'Plus_Jakarta_Sans-Regular', helvetica] font-normal text-gray-400 text-sm tracking-[0.21px] leading-[14px] whitespace-nowrap ">
                    Vehicle Details
                  </div>
                </div>
                <div className="item-end gap-4 p-3 flex flex-col justify-center relative self-stretch w-full flex-[0_0_auto] rounded-md">
                    {/* First Column: Value of vehicle */}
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
                  value={selectedUsage}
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
                                    value={selectedOption}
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
                                    value={inputValue}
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
                                    value={inputValue}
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
                    value={selectedOption}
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
                  id="first-name"
                  name="first-name"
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
                  id="first-name"
                  name="first-name"
                  type="number"
                  placeholder="0"
                  autoComplete="given-name"
                  className="block w-full rounded-md bg-white px-3 py-3 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2  sm:text-sm/6"
                />
              </div>
            </div>
          </div>
        </div>
                </div>
              </div>
            )}
            {activeTab === "coverage" && (
              <div className="items-start gap-6 p-4 border border-solid border-[#f4f4f4] flex flex-col justify-center relative self-stretch w--full flex-[0_0_auto] rounded-r-md">
                <div className="inline-lex flex-col items-center justify-center gap-6 px-3 py-4 relative flex-[0_0_auto] bg-[#f9f9f9] rounded">
                  <div className="relative w-fit mt-[-1.00px] [font-family: 'Plus_Jakarta_Sans-Regular', helvetica] font-normal text-gray-400 text-sm tracking-[0.21px] leading-[14px] whitespace-nowrap ">
                    Coverage
                  </div>
                </div>
                <div className="item-end gap-4 p-3 flex flex-col justify-center relative self-stretch w-full flex-[0_0_auto] rounded-md">
                  <div className="flex items-start gap-4 relative self-stretch w-full flex-[0_0_auto]">
                    <div className="flex-1 grow flex flex-col items-start relative">
                      <div className="flex flex-col items-start gap-1.5 relative self-stretch w-full flex-[0_0_auto]">
                        <div className="flex flex-col items-start gap-1.5 relative self-stretch w-full flex-[0_0_auto]">
                          <div className="flex items-center gap-2 relative self-stretch w-full flex-[0_0_auto]">
                            <p className="relative w-fit mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-Medium',Helvetica] font-medium text-transparent text-sm tracking-[0] leading-[19.6px] whitespace-nowrap">
                              <span className="text-[#212121]">
                                Cover Period
                              </span>

                              <span className="text-[#f04437]">*</span>
                            </p>
                          </div>

                          <div className=" w-full">
                            <Select
                              options={usageOptions}
                              value={selectedUsage}
                              onChange={handleUsageChange}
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
                    </div>
                  </div>
                </div>
              </div>
            )}
            <button className="all-[unset] box-border flex items-center justify-center gap-2 px-8 py-5 relative bg-gray-950 rounded-3xl shadow-elevated w-full mt-[-1.00px] [font-family: 'Plus_Jakarta_Sans-SemiBold', helvetica] font-semibold text-gray-100 text-lg text-center tracking-[0.18px] leading-[18px] whitespace-nowrap">
              Save
            </button>
            <button
              onClick={closeModal}
              className="items-center justify-center gap-2 px-6 py-5 flex-1 grow bg-mojoprimarywhite-sand rounded-3xl border border-solid border-gray-100 flex relative  w-full mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold text-mojoprimarydark-text text-lg text-center tracking-[-0.18px] leading-[18px] whitespace-nowrap"
            >
              Cancel
            </button>

            {/* Form inside modal */}
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Actions */}
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default ProcessQuote;
