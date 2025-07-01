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
import { useNavigate, Link, useLocation } from "react-router-dom";
import logo from "../assets/images/mojoLogo.png";
import { Mail, Phone } from "lucide-react";
import { getCurrency, getUsage } from "../apis/apiservice";
import { FaRegQuestionCircle } from "react-icons/fa";
import { IoInformationCircleOutline } from "react-icons/io5";
import Select from "react-select";
import zinit from "../assets/images/zinit.png"
import logos from "../assets/images/logo.svg"

const ProcessQuote = ({ active, disabled, mixed, size }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { quote, vehicleDetails } = location.state || {};

  console.log("Quote Result:", quote);
  console.log("Vehicle Details:", vehicleDetails);
  // const quote = state?.quote;
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    amount: "",
  });
  
    const [selectedPayment, setSelectedPayment] = useState(null);
  
    const handleSelect = (method) => {
      setSelectedPayment(method);
    };
  
    const handleContinue = () => {
      // Trigger payment logic
      console.log('Selected:', selectedPayment);
    };
    const onClose = () => {
      setIsPaymentModalOpen(false);
    };
    
  
    // if (!isOpen) return null;

  const [usageOptions, setUsageOptions] = useState([]); // Options for dropdown
  const [selectedUsage, setSelectedUsage] = useState(null);
  const [currency, setCurrency] = useState([]); // To store the fetched currency data
  const [selectedOption, setSelectedOption] = useState(""); // To store selected option value
  const [inputValue, setInputValue] = useState(""); // For the input field
  const [error, setError] = useState("");
  const [selectedPremium, setSelectedPremium] = useState(null);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);
  const openUserModal = () => setIsUserModalOpen(true);
  const openPaymentModal = () => setIsPaymentModalOpen(true);
  const closePaymentModal = () => setIsPaymentModalOpen(false);
  const closeUserModal = () => setIsUserModalOpen(false);
  const [activeTab, setActiveTab] = useState("personal");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted:", formData);
    closeModal(); // Close modal after submission
  };
  const handlepaymentformsRedirect = (premiumAmount) => {
    navigate("/momo-payment", {
      state: { amount: premiumAmount },
    });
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
  const handleRedirect = () => {
    navigate("/"); // Redirects to the home page
  };

  return (
    <>
      <nav className="bg-gray-800 py-3">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <Link to="/" className="flex items-center justify-center">
            <img
              className="relative w-[90px] sm:w-[120px] h-8"
              alt="Original on"
              src={logo}
            />
            <span className="font-bold text-xs md:text-lg text-[#69E07A] leading-[90%]">
              Insurance
            </span>
          </Link>

          <div className="flex flex-col gap-1">
            <div className="text-white text-base md:text-2xl font-bold">
              Motor Quote
            </div>
          </div>
        </div>
      </nav>
      <div className="flex flex-col  IT gap-2.5 px-10 py-[38px] relative bg-[#fbfdfe]">
        <div className="flex-col items-center gap-4 px-4 py-6 bg-[#ffffff] rounded-2xl border border-solid border-[#efede9] flex relative self-stretch w-full flex-[0_0_auto]">
          <div className="flex flex-col gap-6 p-4 bg-[#f7f7f7] rounded-lg border border-solid border-[#f4f4f4] w-full">
            <div className="w-full flex flex-col p-6 rounded-md bg-white shadow-sm">
              <div className="flex flex-col lg:flex-row gap-8">
                {/* Personal Details */}
                <div className="flex-1">
                  <div className="text-gray-400 text-xs mb-2 font-normal uppercase">
                    Personal Details
                  </div>
                  <div className="flex flex-col gap-2">
                    {[
                      { label: "First Name:", value: "Godfred" },
                      { label: "Last Name:", value: "Davidson" },
                      { label: "Mobile Number:", value: "+233 205849417" },
                      {
                        label: "Email Address",
                        value: "godfred.davidson@mojo-pay.com",
                      },
                    ].map(({ label, value }) => (
                      <div className="flex items-start gap-1.5" key={label}>
                        <span className="text-xs font-medium text-mojoprimarydark-text">
                          {label}
                        </span>
                        <span className="text-xs font-semibold text-gray-600">
                          {value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Vehicle Details */}
                <div className="flex-1">
                  <div className="text-gray-400 text-xs mb-2 font-normal uppercase">
                    Vehicle Details
                  </div>
                  <div className="flex flex-col gap-2">
                    {[
                      { label: "Usage:", value: "TAXI" },
                      { label: "Value of Vehicle:", value: "GBP 20,000" },
                      { label: "Cubic Capacity:", value: "150" },
                      { label: "Registration Number:", value: "GR 1234-23" },
                      { label: "Year of Manufacture:", value: "2024" },
                      { label: "Number of Seats:", value: "5" },
                    ].map(({ label, value }) => (
                      <div className="flex items-start gap-1.5" key={label}>
                        <span className="text-xs font-medium text-mojoprimarydark-text">
                          {label}
                        </span>
                        <span className="text-xs font-semibold text-gray-600">
                          {value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Coverage Details */}
                <div className="flex-1">
                  <div className="text-gray-400 text-xs mb-2 font-normal uppercase">
                    Coverage
                  </div>
                  <div className="flex flex-col gap-2">
                    {[
                      { label: "Cover Period:", value: "12 Months" },
                      { label: "Premium Amount:", value: "GHS 1,200" },
                      { label: "Coverage Type:", value: "Comprehensive" },
                      { label: "Start Date:", value: "01/01/2025" },
                      { label: "End Date:", value: "31/12/2025" },
                    ].map(({ label, value }) => (
                      <div className="flex items-start gap-1.5" key={label}>
                        <span className="text-xs font-medium text-mojoprimarydark-text">
                          {label}
                        </span>
                        <span className="text-xs font-semibold text-gray-600">
                          {value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-start gap-10 pt-4 pb-6 px-4 w-full">
            <header className="flex items-center gap-4">
              <h1 className="text-2xl font-bold text-mojoprimarydark-text">
                Buy a premium
              </h1>
            </header>

            {/* Responsive Card Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
              {/* Activa */}
              <div className="flex flex-col gap-6 p-6 bg-[#f7f7f7] rounded border-t-2 border-mojoprimarydark-text">
                <div className="flex flex-col gap-3">
                  <img
                    src={activa}
                    alt="Activa"
                    className="w-[104px] h-10 object-cover"
                  />
                  <p className="text-base font-medium text-mojoprimarydark-text text-center">
                    Activa International Insurance Ghana
                  </p>
                </div>

                <div className="flex flex-col gap-3 w-full">
                  <div
                    onClick={() => {
                      setSelectedPremium(
                        quote.find((q) => q.CoverType === "3").Premium
                      ); // save Premium
                      setIsUserModalOpen(true); // open modal
                    }}
                    className="flex justify-between px-6 py-4 bg-white rounded-lg shadow-elevated cursor-pointer"
                  >
                    <span className="text-xs text-gray-600">THIRD PARTY</span>
                    <div className="flex items-center gap-1">
                      <span className="text-base font-semibold text-mojoprimarydark-text">
                        {vehicleDetails.PurchaseCurrency || "GHS"}
                      </span>
                      <span className="text-xl font-extrabold text-mojoprimarydark-text">
                        {quote.find((q) => q.CoverType === "3")?.Premium ||
                          "N/A"}
                      </span>
                    </div>
                  </div>
                  <div
                    onClick={() => {
                      setSelectedPremium(
                        quote.find((q) => q.CoverType === "2").Premium
                      ); // save Premium
                      setIsUserModalOpen(true); // open modal
                    }}
                    className="flex justify-between px-6 py-4 bg-white rounded-lg shadow-elevated cursor-pointer"
                  >
                    <span className="text-xs text-gray-600">
                      THIRD PARTY FIRE & THEFT
                    </span>
                    <div className="flex items-center gap-1">
                      <span className="text-base font-semibold text-mojoprimarydark-text">
                        {vehicleDetails.PurchaseCurrency || "GHS"}
                      </span>
                      <span className="text-xl font-extrabold text-mojoprimarydark-text">
                        {quote.find((q) => q.CoverType === "2")?.Premium ||
                          "N/A"}
                      </span>
                    </div>
                  </div>
                  <div
                    onClick={() => {
                      setSelectedPremium(
                        quote.find((q) => q.CoverType === "1")?.Premium
                      ); // save Premium
                      setIsUserModalOpen(true); // open modal
                    }}
                    className="flex justify-between px-6 py-4 bg-white rounded-lg shadow-elevated cursor-pointer"
                  >
                    <span className="text-xs text-gray-600">COMPREHENSIVE</span>
                    <div className="flex items-center gap-1">
                      <span className="text-base font-semibold text-mojoprimarydark-text">
                        {vehicleDetails.PurchaseCurrency || "GHS"}
                      </span>
                      <span className="text-xl font-extrabold text-mojoprimarydark-text">
                        {quote.find((q) => q.CoverType === "1")?.Premium ||
                          "N/A"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Donewell */}
              <div className="flex flex-col gap-6 p-6 bg-[#f7f7f7] rounded border-t-2 border-mojoprimarydark-text">
                <div className="flex flex-col gap-3">
                  <img
                    src={done}
                    alt="Donewell"
                    className="w-[104px] h-10 object-cover"
                  />
                  <p className="text-base font-medium text-mojoprimarydark-text text-center">
                    Donewell Insurance Company Limited
                  </p>
                </div>

                <div className="flex flex-col gap-3 w-full">
                  <div
                    onClick={() => {
                      setSelectedPremium(
                        quote.find((q) => q.CoverType === "3").Premium
                      ); // save Premium
                      setIsUserModalOpen(true); // open modal
                    }}
                    className="flex justify-between px-6 py-4 bg-white rounded-lg shadow-elevated cursor-pointer"
                  >
                    <span className="text-xs text-gray-600">THIRD PARTY</span>
                    <div className="flex items-center gap-1">
                      <span className="text-base font-semibold text-mojoprimarydark-text">
                        {vehicleDetails.PurchaseCurrency || "GHS"}
                      </span>
                      <span className="text-xl font-extrabold text-mojoprimarydark-text">
                        {quote.find((q) => q.CoverType === "3")?.Premium ||
                          "N/A"}
                      </span>
                    </div>
                  </div>
                  <div
                     onClick={() => {
                      setSelectedPremium(
                        quote.find((q) => q.CoverType === "2").Premium
                      ); // save Premium
                      setIsUserModalOpen(true); // open modal
                    }}
                    className="flex justify-between px-6 py-4 bg-white rounded-lg shadow-elevated cursor-pointer"
                  >
                    <span className="text-xs text-gray-600">
                      THIRD PARTY FIRE & THEFT
                    </span>
                    <div className="flex items-center gap-1">
                      <span className="text-base font-semibold text-mojoprimarydark-text">
                        {vehicleDetails.PurchaseCurrency || "GHS"}
                      </span>
                      <span className="text-xl font-extrabold text-mojoprimarydark-text">
                        {quote.find((q) => q.CoverType === "2")?.Premium ||
                          "N/A"}
                      </span>
                    </div>
                  </div>
                  <div
                     onClick={() => {
                      setSelectedPremium(
                        quote.find((q) => q.CoverType === "1").Premium
                      ); // save Premium
                      setIsUserModalOpen(true); // open modal
                    }}
                    className="flex justify-between px-6 py-4 bg-white rounded-lg shadow-elevated cursor-pointer"
                  >
                    <span className="text-xs text-gray-600">COMPREHENSIVE</span>
                    <div className="flex items-center gap-1">
                      <span className="text-base font-semibold text-mojoprimarydark-text">
                        {vehicleDetails.PurchaseCurrency || "GHS"}
                      </span>
                      <span className="text-xl font-extrabold text-mojoprimarydark-text">
                        {quote.find((q) => q.CoverType === "1")?.Premium ||
                          "N/A"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Enterprise */}
              <div className="flex flex-col gap-6 p-6 bg-[#f7f7f7] rounded border-t-2 border-mojoprimarydark-text">
                <div className="flex flex-col gap-3">
                  <img
                    src={enter}
                    alt="Enterprise"
                    className="w-[104px] h-10 object-cover"
                  />

                  <p className="text-base font-medium text-mojoprimarydark-text text-center">
                    Enterprise Insurance Ghana
                  </p>
                </div>

                <div className="flex flex-col gap-3 w-full">
                  <div
                     onClick={() => {
                      setSelectedPremium(
                        quote.find((q) => q.CoverType === "3").Premium
                      ); // save Premium
                      setIsUserModalOpen(true); // open modal
                    }}
                    className="flex justify-between px-6 py-4 bg-white rounded-lg shadow-elevated cursor-pointer"
                  >
                    <span className="text-xs text-gray-600">THIRD PARTY</span>
                    <div className="flex items-center gap-1">
                      <span className="text-base font-semibold text-mojoprimarydark-text">
                        {vehicleDetails.PurchaseCurrency || "GHS"}
                      </span>
                      <span className="text-xl font-extrabold text-mojoprimarydark-text">
                        {quote.find((q) => q.CoverType === "3")?.Premium ||
                          "N/A"}
                      </span>
                    </div>
                  </div>
                  <div
                    onClick={() => {
                      setSelectedPremium(
                        quote.find((q) => q.CoverType === "2").Premium
                      ); // save Premium
                      setIsUserModalOpen(true); // open modal
                    }}
                    className="flex justify-between px-6 py-4 bg-white rounded-lg shadow-elevated cursor-pointer"
                  >
                    <span className="text-xs text-gray-600">
                      THIRD PARTY FIRE & THEFT
                    </span>
                    <div className="flex items-center gap-1">
                      <span className="text-base font-semibold text-mojoprimarydark-text">
                        {vehicleDetails.PurchaseCurrency || "GHS"}
                      </span>
                      <span className="text-xl font-extrabold text-mojoprimarydark-text">
                        {quote.find((q) => q.CoverType === "2")?.Premium ||
                          "N/A"}
                      </span>
                    </div>
                  </div>
                  <div
                     onClick={() => {
                      setSelectedPremium(
                        quote.find((q) => q.CoverType === "1").Premium
                      ); // save Premium
                      setIsUserModalOpen(true); // open modal
                    }}
                    className="flex justify-between px-6 py-4 bg-white rounded-lg shadow-elevated cursor-pointer"
                  >
                    <span className="text-xs text-gray-600">COMPREHENSIVE</span>
                    <div className="flex items-center gap-1">
                      <span className="text-base font-semibold text-mojoprimarydark-text">
                        {vehicleDetails.PurchaseCurrency || "GHS"}
                      </span>
                      <span className="text-xl font-extrabold text-mojoprimarydark-text">
                        {quote.find((q) => q.CoverType === "1")?.Premium ||
                          "N/A"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Ghana Union */}
              <div className="flex flex-col gap-6 p-6 bg-[#f7f7f7] rounded border-t-2 border-mojoprimarydark-text">
                <div className="flex flex-col gap-3">
                  <img
                    src={ghana}
                    alt="Ghana Union"
                    className="w-[104px] h-10 object-cover"
                  />
                  {/* <div className="p-3 bg-[#f9f9f9] rounded-lg border border-gray-200">
        </div> */}
                  <p className="text-base font-medium text-mojoprimarydark-text text-center">
                    Ghana Union Assurance
                  </p>
                </div>

                <div className="flex flex-col gap-3 w-full">
                  <div
                     onClick={() => {
                      setSelectedPremium(
                        quote.find((q) => q.CoverType === "3").Premium
                      ); // save Premium
                      setIsUserModalOpen(true); // open modal
                    }}
                    className="flex justify-between px-6 py-4 bg-white rounded-lg shadow-elevated cursor-pointer"
                  >
                    <span className="text-xs text-gray-600">THIRD PARTY</span>
                    <div className="flex items-center gap-1">
                      <span className="text-base font-semibold text-mojoprimarydark-text">
                        {vehicleDetails.PurchaseCurrency || "GHS"}
                      </span>
                      <span className="text-xl font-extrabold text-mojoprimarydark-text">
                        {quote.find((q) => q.CoverType === "3")?.Premium ||
                          "N/A"}
                      </span>
                    </div>
                  </div>
                  <div
                    onClick={() => {
                      setSelectedPremium(
                        quote.find((q) => q.CoverType === "2").Premium
                      ); // save Premium
                      setIsUserModalOpen(true); // open modal
                    }}
                    className="flex justify-between px-6 py-4 bg-white rounded-lg shadow-elevated cursor-pointer"
                  >
                    <span className="text-xs text-gray-600">
                      THIRD PARTY FIRE & THEFT
                    </span>
                    <div className="flex items-center gap-1">
                      <span className="text-base font-semibold text-mojoprimarydark-text">
                        {vehicleDetails.PurchaseCurrency || "GHS"}
                      </span>
                      <span className="text-xl font-extrabold text-mojoprimarydark-text">
                        {quote.find((q) => q.CoverType === "2")?.Premium ||
                          "N/A"}
                      </span>
                    </div>
                  </div>
                  <div
                     onClick={() => {
                      setSelectedPremium(
                        quote.find((q) => q.CoverType === "1").Premium
                      ); // save Premium
                      setIsUserModalOpen(true); // open modal
                    }}
                    className="flex justify-between px-6 py-4 bg-white rounded-lg shadow-elevated cursor-pointer"
                  >
                    <span className="text-xs text-gray-600">COMPREHENSIVE</span>
                    <div className="flex items-center gap-1">
                      <span className="text-base font-semibold text-mojoprimarydark-text">
                        {vehicleDetails.PurchaseCurrency || "GHS"}
                      </span>
                      <span className="text-xl font-extrabold text-mojoprimarydark-text">
                        {quote.find((q) => q.CoverType === "1")?.Premium ||
                          "N/A"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Hollard */}
              <div className="flex flex-col gap-6 p-6 bg-[#f7f7f7] rounded border-t-2 border-mojoprimarydark-text">
                <div className="flex flex-col gap-3">
                  <img
                    src={holland}
                    alt="Hollard"
                    className="w-[104px] h-10 object-cover"
                  />

                  <p className="text-base font-medium text-mojoprimarydark-text text-center">
                    Hollard Ghana
                  </p>
                </div>

                <div className="flex flex-col gap-3 w-full">
                  <div
                     onClick={() => {
                      setSelectedPremium(
                        quote.find((q) => q.CoverType === "3").Premium
                      ); // save Premium
                      setIsUserModalOpen(true); // open modal
                    }}
                    className="flex justify-between px-6 py-4 bg-white rounded-lg shadow-elevated cursor-pointer"
                  >
                    <span className="text-xs text-gray-600">THIRD PARTY</span>
                    <div className="flex items-center gap-1">
                      <span className="text-base font-semibold text-mojoprimarydark-text">
                        {vehicleDetails.PurchaseCurrency || "GHS"}
                      </span>
                      <span className="text-xl font-extrabold text-mojoprimarydark-text">
                        {quote.find((q) => q.CoverType === "3")?.Premium ||
                          "N/A"}
                      </span>
                    </div>
                  </div>
                  <div
                     onClick={() => {
                      setSelectedPremium(
                        quote.find((q) => q.CoverType === "2").Premium
                      ); // save Premium
                      setIsUserModalOpen(true); // open modal
                    }}
                    className="flex justify-between px-6 py-4 bg-white rounded-lg shadow-elevated cursor-pointer"
                  >
                    <span className="text-xs text-gray-600">
                      THIRD PARTY FIRE & THEFT
                    </span>
                    <div className="flex items-center gap-1">
                      <span className="text-base font-semibold text-mojoprimarydark-text">
                        {vehicleDetails.PurchaseCurrency || "GHS"}
                      </span>
                      <span className="text-xl font-extrabold text-mojoprimarydark-text">
                        {quote.find((q) => q.CoverType === "2")?.Premium ||
                          "N/A"}
                      </span>
                    </div>
                  </div>
                  <div
                     onClick={() => {
                      setSelectedPremium(
                        quote.find((q) => q.CoverType === "1").Premium
                      ); // save Premium
                      setIsUserModalOpen(true); // open modal
                    }}
                    className="flex justify-between px-6 py-4 bg-white rounded-lg shadow-elevated cursor-pointer"
                  >
                    <span className="text-xs text-gray-600">COMPREHENSIVE</span>
                    <div className="flex items-center gap-1">
                      <span className="text-base font-semibold text-mojoprimarydark-text">
                        {vehicleDetails.PurchaseCurrency || "GHS"}
                      </span>
                      <span className="text-xl font-extrabold text-mojoprimarydark-text">
                        {quote.find((q) => q.CoverType === "1")?.Premium ||
                          "N/A"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-6 p-6 bg-[#f7f7f7] rounded border-t-2 border-mojoprimarydark-text">
                <div className="flex flex-col gap-3">
                  <img
                    src={salm}
                    alt="Hollard"
                    className="w-[104px] h-10 object-cover"
                  />

                  <p className="text-base font-medium text-mojoprimarydark-text text-center">
                    Sanlam Insurance
                  </p>
                </div>

                <div className="flex flex-col gap-3 w-full">
                  <div
                    onClick={() => {
                      setSelectedPremium(
                        quote.find((q) => q.CoverType === "3").Premium
                      ); // save Premium
                      setIsUserModalOpen(true); // open modal
                    }}
                    className="flex justify-between px-6 py-4 bg-white rounded-lg shadow-elevated cursor-pointer"
                  >
                    <span className="text-xs text-gray-600">THIRD PARTY</span>
                    <div className="flex items-center gap-1">
                      <span className="text-base font-semibold text-mojoprimarydark-text">
                        {vehicleDetails.PurchaseCurrency || "GHS"}
                      </span>
                      <span className="text-xl font-extrabold text-mojoprimarydark-text">
                        {quote.find((q) => q.CoverType === "3")?.Premium ||
                          "N/A"}
                      </span>
                    </div>
                  </div>
                  <div
                     onClick={() => {
                      setSelectedPremium(
                        quote.find((q) => q.CoverType === "2").Premium
                      ); // save Premium
                      setIsUserModalOpen(true); // open modal
                    }}
                    className="flex justify-between px-6 py-4 bg-white rounded-lg shadow-elevated cursor-pointer"
                  >
                    <span className="text-xs text-gray-600">
                      THIRD PARTY FIRE & THEFT
                    </span>
                    <div className="flex items-center gap-1">
                      <span className="text-base font-semibold text-mojoprimarydark-text">
                        {vehicleDetails.PurchaseCurrency || "GHS"}
                      </span>
                      <span className="text-xl font-extrabold text-mojoprimarydark-text">
                        {quote.find((q) => q.CoverType === "2")?.Premium ||
                          "N/A"}
                      </span>
                    </div>
                  </div>
                  <div
                     onClick={() => {
                      setSelectedPremium(
                        quote.find((q) => q.CoverType === "1").Premium
                      ); // save Premium
                      setIsUserModalOpen(true); // open modal
                    }}
                    className="flex justify-between px-6 py-4 bg-white rounded-lg shadow-elevated cursor-pointer"
                  >
                    <span className="text-xs text-gray-600">COMPREHENSIVE</span>
                    <div className="flex items-center gap-1">
                      <span className="text-base font-semibold text-mojoprimarydark-text">
                        {vehicleDetails.PurchaseCurrency || "GHS"}
                      </span>
                      <span className="text-xl font-extrabold text-mojoprimarydark-text">
                        {quote.find((q) => q.CoverType === "1")?.Premium ||
                          "N/A"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-6 p-6 bg-[#f7f7f7] rounded border-t-2 border-mojoprimarydark-text">
                <div className="flex flex-col gap-3">
                  <img
                    src={star}
                    alt="Hollard"
                    className="w-[104px] h-10 object-cover"
                  />

                  <p className="text-base font-medium text-mojoprimarydark-text text-center">
                    Star Assurance Ghana
                  </p>
                </div>

                <div className="flex flex-col gap-3 w-full">
                  <div
                     onClick={() => {
                      setSelectedPremium(
                        quote.find((q) => q.CoverType === "3").Premium
                      ); // save Premium
                      setIsUserModalOpen(true); // open modal
                    }}
                    className="flex justify-between px-6 py-4 bg-white rounded-lg shadow-elevated cursor-pointer"
                  >
                    <span className="text-xs text-gray-600">THIRD PARTY</span>
                    <div className="flex items-center gap-1">
                      <span className="text-base font-semibold text-mojoprimarydark-text">
                        {vehicleDetails.PurchaseCurrency || "GHS"}
                      </span>
                      <span className="text-xl font-extrabold text-mojoprimarydark-text">
                        {quote.find((q) => q.CoverType === "3")?.Premium ||
                          "N/A"}
                      </span>
                    </div>
                  </div>
                  <div
                     onClick={() => {
                      setSelectedPremium(
                        quote.find((q) => q.CoverType === "2").Premium
                      ); // save Premium
                      setIsUserModalOpen(true); // open modal
                    }}
                    className="flex justify-between px-6 py-4 bg-white rounded-lg shadow-elevated cursor-pointer"
                  >
                    <span className="text-xs text-gray-600">
                      THIRD PARTY FIRE & THEFT
                    </span>
                    <div className="flex items-center gap-1">
                      <span className="text-base font-semibold text-mojoprimarydark-text">
                        {vehicleDetails.PurchaseCurrency || "GHS"}
                      </span>
                      <span className="text-xl font-extrabold text-mojoprimarydark-text">
                        {quote.find((q) => q.CoverType === "2")?.Premium ||
                          "N/A"}
                      </span>
                    </div>
                  </div>
                  <div
                    onClick={() => {
                      setSelectedPremium(
                        quote.find((q) => q.CoverType === "1").Premium
                      ); // save Premium
                      setIsUserModalOpen(true); // open modal
                    }}
                    className="flex justify-between px-6 py-4 bg-white rounded-lg shadow-elevated cursor-pointer"
                  >
                    <span className="text-xs text-gray-600">COMPREHENSIVE</span>
                    <div className="flex items-center gap-1">
                      <span className="text-base font-semibold text-mojoprimarydark-text">
                        {vehicleDetails.PurchaseCurrency || "GHS"}
                      </span>
                      <span className="text-xl font-extrabold text-mojoprimarydark-text">
                        {quote.find((q) => q.CoverType === "1")?.Premium ||
                          "N/A"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-6 p-6 bg-[#f7f7f7] rounded border-t-2 border-mojoprimarydark-text">
                <div className="flex flex-col gap-3">
                  <img
                    src={sunu}
                    alt="Hollard"
                    className="w-[104px] h-10 object-cover"
                  />

                  <p className="text-base font-medium text-mojoprimarydark-text text-center">
                    Sunu Assurances Ghana
                  </p>
                </div>

                <div className="flex flex-col gap-3 w-full">
                  <div
                     onClick={() => {
                      setSelectedPremium(
                        quote.find((q) => q.CoverType === "3").Premium
                      ); // save Premium
                      setIsUserModalOpen(true); // open modal
                    }}
                    className="flex justify-between px-6 py-4 bg-white rounded-lg shadow-elevated cursor-pointer"
                  >
                    <span className="text-xs text-gray-600">THIRD PARTY</span>
                    <div className="flex items-center gap-1">
                      <span className="text-base font-semibold text-mojoprimarydark-text">
                        {vehicleDetails.PurchaseCurrency || "GHS"}
                      </span>
                      <span className="text-xl font-extrabold text-mojoprimarydark-text">
                        {quote.find((q) => q.CoverType === "3")?.Premium ||
                          "N/A"}
                      </span>
                    </div>
                  </div>
                  <div
                     onClick={() => {
                      setSelectedPremium(
                        quote.find((q) => q.CoverType === "2").Premium
                      ); // save Premium
                      setIsUserModalOpen(true); // open modal
                    }}
                    className="flex justify-between px-6 py-4 bg-white rounded-lg shadow-elevated cursor-pointer"
                  >
                    <span className="text-xs text-gray-600">
                      THIRD PARTY FIRE & THEFT
                    </span>
                    <div className="flex items-center gap-1">
                      <span className="text-base font-semibold text-mojoprimarydark-text">
                        {vehicleDetails.PurchaseCurrency || "GHS"}
                      </span>
                      <span className="text-xl font-extrabold text-mojoprimarydark-text">
                        {quote.find((q) => q.CoverType === "2")?.Premium ||
                          "N/A"}
                      </span>
                    </div>
                  </div>
                  <div
                     onClick={() => {
                      setSelectedPremium(
                        quote.find((q) => q.CoverType === "1").Premium
                      ); // save Premium
                      setIsUserModalOpen(true); // open modal
                    }}
                    className="flex justify-between px-6 py-4 bg-white rounded-lg shadow-elevated cursor-pointer"
                  >
                    <span className="text-xs text-gray-600">COMPREHENSIVE</span>
                    <div className="flex items-center gap-1">
                      <span className="text-base font-semibold text-mojoprimarydark-text">
                        {vehicleDetails.PurchaseCurrency || "GHS"}
                      </span>
                      <span className="text-xl font-extrabold text-mojoprimarydark-text">
                        {quote.find((q) => q.CoverType === "1")?.Premium ||
                          "N/A"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-6 p-6 bg-[#f7f7f7] rounded border-t-2 border-mojoprimarydark-text">
                <div className="flex flex-col gap-3">
                  <img
                    src={vangurd}
                    alt="Hollard"
                    className="w-[104px] h-10 object-cover"
                  />

                  <p className="text-base font-medium text-mojoprimarydark-text text-center">
                    Vanguard Assurance Company Limited
                  </p>
                </div>

                <div className="flex flex-col gap-3 w-full">
                  <div
                     onClick={() => {
                      setSelectedPremium(
                        quote.find((q) => q.CoverType === "3").Premium
                      ); // save Premium
                      setIsUserModalOpen(true); // open modal
                    }}
                    className="flex justify-between px-6 py-4 bg-white rounded-lg shadow-elevated cursor-pointer"
                  >
                    <span className="text-xs text-gray-600">THIRD PARTY</span>
                    <div className="flex items-center gap-1">
                      <span className="text-base font-semibold text-mojoprimarydark-text">
                        {vehicleDetails.PurchaseCurrency || "GHS"}
                      </span>
                      <span className="text-xl font-extrabold text-mojoprimarydark-text">
                        {quote.find((q) => q.CoverType === "3")?.Premium ||
                          "N/A"}
                      </span>
                    </div>
                  </div>
                  <div
                     onClick={() => {
                      setSelectedPremium(
                        quote.find((q) => q.CoverType === "2").Premium
                      ); // save Premium
                      setIsUserModalOpen(true); // open modal
                    }}
                    className="flex justify-between px-6 py-4 bg-white rounded-lg shadow-elevated cursor-pointer"
                  >
                    <span className="text-xs text-gray-600">
                      THIRD PARTY FIRE & THEFT
                    </span>
                    <div className="flex items-center gap-1">
                      <span className="text-base font-semibold text-mojoprimarydark-text">
                        {vehicleDetails.PurchaseCurrency || "GHS"}
                      </span>
                      <span className="text-xl font-extrabold text-mojoprimarydark-text">
                        {quote.find((q) => q.CoverType === "2")?.Premium ||
                          "N/A"}
                      </span>
                    </div>
                  </div>
                  <div
                     onClick={() => {
                      setSelectedPremium(
                        quote.find((q) => q.CoverType === "1").Premium
                      ); // save Premium
                      setIsUserModalOpen(true); // open modal
                    }}
                    className="flex justify-between px-6 py-4 bg-white rounded-lg shadow-elevated cursor-pointer"
                  >
                    <span className="text-xs text-gray-600">COMPREHENSIVE</span>
                    <div className="flex items-center gap-1">
                      <span className="text-base font-semibold text-mojoprimarydark-text">
                        {vehicleDetails.PurchaseCurrency || "GHS"}
                      </span>
                      <span className="text-xl font-extrabold text-mojoprimarydark-text">
                        {quote.find((q) => q.CoverType === "1")?.Premium ||
                          "N/A"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="inline-flex items-center justify-center gap-2 px-6 py-4 relative flex-[0_0_auto] rounded-[14px]">
            <button
              onClick={handleRedirect}
              className="relative w-fit mt-[-1.00px] font-semibold text-mojoprimarydark-text text-lg text-center rounded-3xl  tracking-[-0.18px] leading-[27px] whitespace-nowrap px-4 py-2 cursor-pointer transition duration-300 hover:bg-black hover:text-white"
            >
              Buy later
            </button>
          </div>

          <div
            onClick={openModal}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 absolute top-[184px] ml-350 bg-[#4500FF] rounded-3xl shadow-elevated"
          >
            <div className="relative w-fit mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold text-[#ffffff] text-sm text-center tracking-[-0.14px] leading-[14px] whitespace-nowrap cursor-pointer">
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
                            <span className="text-[#212121]">
                              Value of vehicle
                            </span>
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
                          <span className="text-[#212121]">
                            Cubic Capacity (CC)
                          </span>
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
                              <span className="text-[#212121]">
                                Registration number
                              </span>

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
                          {error && (
                            <p className="text-red-500 mt-2">{error}</p>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex-col items-start flex-1 grow flex relative self-stretch">
                      <div className="flex flex-col items-start gap-1.5 relative self-stretch w-full flex-[0_0_auto]">
                        <div className="flex flex-col items-start gap-1.5 relative self-stretch w-full flex-[0_0_auto]">
                          <div className="flex items-center gap-2 relative self-stretch w-full flex-[0_0_auto]">
                            <p className="relative w-fit mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-Medium',Helvetica] font-medium text-transparent text-sm tracking-[0] leading-[19.6px] whitespace-nowrap">
                              <span className="text-[#212121]">
                                Year of Manufacture
                              </span>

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
                              <span className="text-[#212121]">
                                Number of Seats
                              </span>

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

      {isUserModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-transparent bg-opacity-40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-lg w-full max-w-4xl p-6  ">
            <h2 className="text-center text-2xl font-semibold mb-4">
              Motor Insurance Quote
            </h2>

            <div className="border border-gray-300 rounded-xl p-4">
              <div className="bg-gray-100 px-4 py-2 rounded-md text-sm font-medium mb-4 w-fit">
                Personal Details
              </div>

              <form className="space-y-4">
                <div className="flex gap-4">
                  <div className="w-full">
                    <label className="block text-sm font-medium mb-1">
                      First Name<span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="Hakeem"
                      className="w-full border border-gray-300 rounded-md px-3 py-2"
                    />
                  </div>

                  <div className="w-full">
                    <label className="block text-sm font-medium mb-1">
                      Last Name<span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="Adjei"
                      className="w-full border border-gray-300 rounded-md px-3 py-2"
                    />
                  </div>
                  <div className="w-full">
                    <label className="block text-sm font-medium mb-1">
                      Other Name
                    </label>
                    <input
                      type="text"
                      placeholder="Adjei"
                      className="w-full border border-gray-300 rounded-md px-3 py-2"
                    />
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-full">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Title <span className="text-red-500">*</span>
                    </label>
                    <select className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm">
                      <option value="">Select Title</option>
                      <option value="Mr">Mr</option>
                      <option value="Mrs">Mrs</option>
                      <option value="Miss">Miss</option>
                      <option value="Dr">Dr</option>
                    </select>
                  </div>

                  <div className="w-full">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Gender <span className="text-red-500">*</span>
                    </label>
                    <select className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm">
                      <option value="">Select Gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                    </select>
                  </div>
                  <div className="w-full">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Date of Birth <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="date"
                      className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Business or Occupation
                  </label>
                  <div className="flex items-center border border-gray-300 rounded-md px-3 py-2">
                    <i className="fas fa-phone text-gray-400 mr-2" />
                    <input
                      type="text"
                      placeholder="Occupation"
                      className="w-full outline-none"
                    />
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-full">
                    <label className="block text-sm font-medium mb-1">
                      Primary Mobile<span className="text-red-500">*</span>
                    </label>
                    <div className="flex items-center border border-gray-300 rounded-md px-3 py-2">
                      <i className="fas fa-phone text-gray-400 mr-2" />
                      <input
                        type="text"
                        placeholder="054 531 2345"
                        className="w-full outline-none"
                      />
                    </div>
                  </div>
                  <div className="w-full">
                    <label className="block text-sm font-medium mb-1">
                      Secondary Mobile
                    </label>
                    <div className="flex items-center border border-gray-300 rounded-md px-3 py-2">
                      <i className="fas fa-phone text-gray-400 mr-2" />
                      <input
                        type="text"
                        placeholder="054 531 2345"
                        className="w-full outline-none"
                      />
                    </div>
                  </div>
                  <div className="w-full">
                    <label className="block text-sm font-medium mb-1">
                      Email<span className="text-red-500">*</span>
                    </label>
                    <div className="flex items-center border border-gray-300 rounded-md px-3 py-2">
                      <i className="fas fa-envelope text-gray-400 mr-2" />
                      <input
                        type="email"
                        placeholder="Godfred.Davidson@mojo-pay.com"
                        className="w-full outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* <div className="flex gap-4">
                <div className="w-full">
                  <label className="block text-sm font-medium mb-1">
                    Region of Residence<span className="text-red-500">*</span>
                  </label>
                  <div className="flex items-center border border-gray-300 rounded-md px-3 py-2">
                    <i className="fas fa-phone text-gray-400 mr-2" />
                    <input
                      type="text"
                      placeholder="054 531 2345"
                      className="w-full outline-none"
                    />
                  </div>
                </div>
                <div className="w-full">
                  <label className="block text-sm font-medium mb-1">
                    City
                  </label>
                  <div className="flex items-center border border-gray-300 rounded-md px-3 py-2">
                    <i className="fas fa-phone text-gray-400 mr-2" />
                    <input
                      type="text"
                      placeholder="Eg: Accra"
                      className="w-full outline-none"
                    />
                  </div>
                </div>
                <div className="w-full">
                  <label className="block text-sm font-medium mb-1">
                    Digital Address
                  </label>
                  <div className="flex items-center border border-gray-300 rounded-md px-3 py-2">
                    <i className="fas fa-envelope text-gray-400 mr-2" />
                    <input
                      type="text"
                      placeholder="GS-12434-54"
                      className="w-full outline-none"
                    />
                  </div>
                </div>

                </div> */}
                {/* <div className="flex gap-4">
                <div className="w-full">
                  <label className="block text-sm font-medium mb-1">
                    Residential Address
                  </label>
                  <div className="flex items-center border border-gray-300 rounded-md px-3 py-2">
                    <i className="fas fa-phone text-gray-400 mr-2" />
                    <textarea
                      type="text"
                      placeholder="054 531 2345"
                      className="w-full outline-none"
                    />
                  </div>
                </div>
                <div className="w-full">
                  <label className="block text-sm font-medium mb-1">
                    Postal Address
                  </label>
                  <div className="flex items-center border border-gray-300 rounded-md px-3 py-2">
                    <i className="fas fa-phone text-gray-400 mr-2" />
                    <textarea
                      type="text"
                      placeholder="Eg: Accra"
                      className="w-full outline-none"
                    />
                  </div>
                </div>
               

                </div> */}
                <div className="flex gap-4">
                  <div className="w-full">
                    <label className="block text-sm font-medium mb-1">
                      Nationality
                    </label>
                    <div className="flex items-center border border-gray-300 rounded-md px-3 py-2">
                      <i className="fas fa-phone text-gray-400 mr-2" />
                      <input
                        type="text"
                        placeholder="054 531 2345"
                        className="w-full outline-none"
                      />
                    </div>
                  </div>
                  <div className="w-full">
                    <label className="block text-sm font-medium mb-1">
                      ID Type <span className="text-red-500">*</span>
                    </label>
                    <div className="flex items-center border border-gray-300 rounded-md px-3 py-2">
                      <i className="fas fa-phone text-gray-400 mr-2" />
                      <input
                        type="text"
                        placeholder="Eg: Accra"
                        className="w-full outline-none"
                      />
                    </div>
                  </div>
                  <div className="w-full">
                    <label className="block text-sm font-medium mb-1">
                      ID Number <span className="text-red-500">*</span>
                    </label>
                    <div className="flex items-center border border-gray-300 rounded-md px-3 py-2">
                      <i className="fas fa-envelope text-gray-400 mr-2" />
                      <input
                        type="text"
                        placeholder="GS-12434-54"
                        className="w-full outline-none"
                      />
                    </div>
                  </div>
                </div>

                <hr className="my-4 border-t border-gray-300" />

                <p className="text-sm text-gray-500">
                  By proceeding, you agree to allow us to save your information
                  to enable this purchase.
                  <strong>
                    A confirmation email will be sent to your email address.
                  </strong>
                </p>

                <div className="flex flex-col gap-3 mt-6">
                  <button
                    onClick={() => {
                      if (!selectedPremium) {
                        alert("Please select a premium before continuing.");
                        return;
                      }
                      setIsUserModalOpen(false);
                      setIsPaymentModalOpen(true);
                    }}
                    type="button" // Prevent default form submit
                    className="bg-indigo-700 text-white rounded-full py-3 text-center hover:bg-indigo-900 transition"
                  >
                    Confirm purchase
                  </button>
                  <button
                    type="button"
                    onClick={closeUserModal}
                    className="border border-gray-300 text-gray-700 rounded-full py-3 text-center hover:bg-gray-100 transition"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
      {isPaymentModalOpen && (
     <div className="fixed inset-0 z-50 flex items-center justify-center bg-transparent bg-opacity-40 backdrop-blur-sm">
     <div className="bg-white rounded-xl shadow-lg w-[90%] max-w-md p-6">
       <h2 className="text-lg font-semibold text-center mb-6">Choose payment method</h2>
   
       {/* Momo Payment */}
       <div
         className={`flex items-center justify-between border p-4 rounded-xl mb-4 cursor-pointer transition-all ${
           selectedPayment === 'momo'
             ? 'border-[#5700FF] bg-[#F3EFFF]'
             : 'border-gray-200'
         }`}
         onClick={() => handleSelect('momo')}
       >
         <div className="flex items-center gap-4">
           <img src={logo} alt="Mojopay" className="w-10 h-10" />
           <div>
             <h3 className="font-semibold">Momo Payment</h3>
             <p className="text-sm text-gray-500">Pay with mobile money</p>
           </div>
         </div>
         <div
           className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
             selectedPayment === 'momo' ? 'border-[#5700FF]' : 'border-gray-300'
           }`}
         >
           {selectedPayment === 'momo' && (
             <div className="w-2.5 h-2.5 rounded-full bg-[#5700FF]" />
           )}
         </div>
       </div>
   
       {/* Card Payment */}
       <div
         className={`flex items-center justify-between border p-4 rounded-xl mb-6 cursor-pointer transition-all ${
           selectedPayment === 'card'
             ? 'border-[#5700FF] bg-[#F3EFFF]'
             : 'border-gray-200'
         }`}
         onClick={() => handleSelect('card')}
       >
         <div className="flex items-center gap-4">
           <img src={zinit} alt="Card" className="w-10 h-10" />
           <div>
             <h3 className="font-semibold">Card Payment</h3>
             <p className="text-sm text-gray-500">Pay with Card</p>
           </div>
         </div>
         <div
           className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
             selectedPayment === 'card' ? 'border-[#5700FF]' : 'border-gray-300'
           }`}
         >
           {selectedPayment === 'card' && (
             <div className="w-2.5 h-2.5 rounded-full bg-[#5700FF]" />
           )}
         </div>
       </div>
   
       <p className="text-xs text-center text-gray-400 mb-4">
         By proceeding, you agree to our privacy policy
       </p>
   
       {/* Show this button ONLY when a payment is selected */}
       {selectedPayment && (
         <button
           onClick={() => {
             if (!selectedPremium) {
               alert('Please select a premium before continuing.');
               return;
             }
   
             if (selectedPayment === 'card') {
               // Redirect to card payment page
               window.location.href = '/card-payment'; // <-- replace with your real card payment route
             } else if (selectedPayment === 'momo') {
               // Proceed with momo payment
               handlepaymentformsRedirect(selectedPremium);
             }
           }}
           className="w-full py-2 rounded-xl text-white font-semibold transition bg-[#5700FF] hover:bg-[#4800d9]"
         >
           Continue to pay
         </button>
       )}
   
       <button
         onClick={onClose}
         className="w-full mt-3 py-2 rounded-xl border border-gray-300 text-gray-700 hover:bg-gray-100 transition"
       >
         Cancel
       </button>
     </div>
   </div>
   
      )}
    </>
  );
};

export default ProcessQuote;
