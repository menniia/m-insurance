import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import axios from "axios";

const MomoPaymentForm = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const [network, setNetwork] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [name, setName] = useState("");
  const [amount, setAmount] = useState(location.state?.amount || "");
  const [isFormComplete, setIsFormComplete] = useState(false);

  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState("Initializing payment...");
  const [paymentId, setPaymentId] = useState(null);

  useEffect(() => {
    setIsFormComplete(network && phoneNumber && name && amount);
  }, [network, phoneNumber, name, amount]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isFormComplete) return;
  
    setShowPopup(true);
    setPopupMessage("Generating OTP...");
  
    try {
      const response = await axios.post("https://asiac.mojo-pay.com/v1/generateotp", JSON.stringify(phoneNumber), {
        headers: {
           "Content-Type": "application/json"
        }
      });
  
      if (response.status === 200) {
        setShowPopup(false);
        // Redirect to OTP confirmation page with form data
        navigate("/otp-confirmation", {
          state: { network, phoneNumber, name, amount },
        });
      } else {
        alert("Failed to generate OTP. Please try again.");
        setShowPopup(false);
      }
    } catch (error) {
      alert("Error generating OTP. Please check your network.");
      setShowPopup(false);
    }
  };
  

  return (
    <div className="min-height-screen bg-[#FBFDFE] py-10 px-4 sm:px-6 lg:px[150px]">
      <div className="max-w-[1140px] mx-auto">
        {/* Header */}
        <header className="grid grid-rows-2 gap-2">
          <h3 className="text-2xl font-bold text-center tracking-[-0.36px] leading-[28.8px] whitespace-nowrap">
            Momo Payment
          </h3>
          <p className="text-xs font-medium text-center tracking-[-0.12px] leading-[16.8px]">
            Payment
          </p>
        </header>

        {/* Container */}
        <div className="bg-white text-center rounded-2xl border border-[#F5F5F3] shadow-lg p-6 md:p-8">
          <span className="text-[#ADB9C8] text-sm p-2 rounded-sm bg-[#FAFAFA]">
            Policy Renewal
          </span>

          <div className="max-w-[494px] mx-auto space-y-6 rounded-2xl mt-4 border border-[#F5F5F3] shadow-lg p-[16px]">
            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Select Network */}
              <div className="space-y-2">
                <label
                  htmlFor="selectNetwork"
                  className="block text-sm text-left font-medium text-[#212121]"
                >
                  Select Network <span className="text-[#F04438]">*</span>
                </label>
                <div className="relative">
                  <select
                    name="selectNetwork"
                    id="network"
                    value={network}
                    onChange={(e) => setNetwork(e.target.value)}
                    className="block w-full bg-[#F7F7F7] text-[#212121] text-[16px] pl-4 pr-10 py-3 text-base border border-[#E6EAF2] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 rounded-lg appearance-none"
                  >
                    <option value="">Select</option>
                    <option value="MTN">MTN</option>
                    <option value="Telecel">Telecel</option>
                    <option value="AirtelTigo">AirtelTigo</option>
                  </select>
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                    <img
                      src="./images/CaretDown.svg"
                      alt="Caret-Down"
                      className="w-[21px] h-5.5"
                    />
                  </div>
                </div>
              </div>

              {/* Phone Number */}
              <div className="space-y-2">
                <label
                  htmlFor="phoneNumber"
                  className="block text-sm text-left font-medium text-[#212121]"
                >
                  Phone Number <span className="text-[#F04438]">*</span>
                </label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                    <img
                      src="./images/Phone.svg"
                      alt="Phone Icon"
                      className="w-6 h-6 text-[#94A3B8]"
                    />
                  </div>
                  <input
                    type="tel"
                    name="phoneNumber"
                    id="phoneNumber"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="012 345 6789"
                    className="block w-full text-[#212121] text-[16px] pl-12 pr-4 py-3 text-base border border-[#E6EAF2] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 rounded-lg"
                  />
                </div>
              </div>

              {/* Name */}
              <div className="space-y-2">
                <label
                  htmlFor="name"
                  className="block text-sm text-left font-medium text-[#212121]"
                >
                  Name <span className="text-[#F04438]">*</span>
                </label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                    <img
                      src="./images/UserCircle.svg"
                      alt="User Icon"
                      className="w-6 h-6 text-[#94A3B8]"
                    />
                  </div>
                  <input
                    type="text"
                    name="name"
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your Name"
                    className="block w-full text-[#212121] text-[16px] pl-12 pr-4 py-3 text-base border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 rounded-lg"
                  />
                </div>
              </div>

              <hr className="text-[#F8F8F8]" />

              {/* Amount */}
              <div className="space-y-2">
                <label
                  htmlFor="amount"
                  className="block text-sm text-left font-medium text-[#212121]"
                >
                  Amount <span className="text-[#F04438]">*</span>
                </label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                    <img
                      src="./images/Text.svg"
                      alt="Amount Icon"
                      className="w-9 h-6 text-[#212121]"
                    />
                  </div>
                  <input
                    type="number"
                    name="amount"
                    id="amount"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0.00"
                    className="block w-full pl-16 pr-4 py-3 text-base border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 rounded-lg"
                  />
                </div>
              </div>

              {/* Pay */}
              <div className="py-10 px-4">
                <button
                  type="submit"
                  disabled={!isFormComplete}
                  className={`w-full text-[#ffffff] rounded-full py-4 px-14 text-sm font-medium transition-colors leading-[14px] ${
                    isFormComplete
                      ? "bg-[#5700FF] hover:bg-[#5700FF] cursor-pointer"
                      : "bg-[#E2E8F0] cursor-not-allowed"
                  }`}
                >
                  Pay
                </button>
              </div>
            </form>
            {/* Popup Modal */}
            {showPopup && (
              <div className="fixed inset-0 flex items-center justify-center bg-opacity-50 z-50">
                <div className="bg-white p-6 rounded-xl shadow-md text-center max-w-sm w-full">
                  <p className="text-lg font-semibold">{popupMessage}</p>
                  <div className="mt-4 mx-auto w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="mt-10 text-center text-[#94A3B8] text-sm leading-[14px]">
        <p>Powered by &copy; {new Date().getFullYear()} Mojo Payment Limited</p>
      </div>
    </div>
  );                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    
};

export default MomoPaymentForm;
