import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import axios from "axios";

const OTPConfirmation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const data = location.state;

  const [otp, setOtp] = useState("");
  const [amount, setMoney] = useState(data?.amount || "");
  const [isFormComplete, setIsFormComplete] = useState(false);
  const [isTimerRunning, setIsTimerRunning] = useState(true);
  const [timer, setTimer] = useState(60);
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState("Sending payment prompt...");
  const phoneNumber = data?.phoneNumber || "";

  useEffect(() => {
    setIsFormComplete(otp && amount);
  }, [otp, amount]);

  useEffect(() => {
    if (isTimerRunning && timer > 0) {
      const countdown = setTimeout(() => setTimer(timer - 1), 1000);
      return () => clearTimeout(countdown);
    }
  }, [isTimerRunning, timer]);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
  
    if (!otp || !amount) {
      alert("Please fill in all required fields.");
      return;
    }
  
    setShowPopup(true);
    setPopupMessage("Verifying OTP...");
  
    try {
      const verifyRes = await axios.post(
        "https://asiac.mojo-pay.com/v1/verifyotp",
        { phoneNumber, otp },
        { headers: { "Content-Type": "application/json" } }
      );
  
      console.log("✅ OTP Verify Response:", verifyRes.data);
  
      const isVerified =
        verifyRes.status === 200 &&
        typeof verifyRes.data === "string" &&
        verifyRes.data.toLowerCase().includes("otp verified");
  
      if (isVerified) {
        setPopupMessage("Pushing payment prompt...");
  
        const orderId = Math.floor(Math.random() * 1000000) + 1;
  
        const createRes = await axios.post(
          "https://asiac.mojo-pay.com/v1/integrations/createpayment",
          {
            name: data.name || "No Name",
            mobile: data.phoneNumber,
            email: data.email || "no-email@example.com",
            FeeTypeCode: "",
            amount: data.amount,
            mobile_network: data.network,
            order_id: orderId,
            order_desc: "Payment",
          },
          { headers: { "Content-Type": "application/json" } }
        );
  
        console.log("✅ Payment Creation Response:", createRes.data);
  
        if (createRes.status === 200) {
          setShowPopup(false);
          navigate("/payment-checkout", {
            state: { ...data, otp, amount, orderId },
          });
        } else {
          alert("Failed to initiate payment.");
          setShowPopup(false);
        }
      } else {
        alert("Invalid OTP. Please try again.");
        setShowPopup(false);
      }
    } catch (error) {
      console.error("❌ OTP/Payment Error:", error.response?.data || error.message);
      alert("Error verifying OTP or processing payment.");
      setShowPopup(false);
    }
  };
  

  const handleCancel = (e) => {
    e.preventDefault();
    navigate("/payment-cancelled");
  };

  return (
    <div className="min-height-screen bg-[#FBFDFE] py-10 px-4 sm:px-6 lg:px-[150px]">
      <div className="max-w-[1140px] mx-auto">
        <h3 className="text-2xl font-bold text-center">Momo Payment</h3>
        <p className="text-xs font-medium text-center">OTP Confirmation</p>

        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 mt-4">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label htmlFor="otp" className="block text-sm font-medium text-left">
                Enter OTP sent to {phoneNumber} <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="otp"
                id="otp"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                className="w-full p-3 border rounded-lg"
                placeholder="Enter OTP"
              />
              {isTimerRunning && timer > 0 && <span>{formatTime(timer)}</span>}
            </div>

            <div className="space-y-2">
              <label htmlFor="amount" className="block text-sm font-medium text-left">
                Amount <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                name="amount"
                id="amount"
                value={amount}
                onChange={(e) => setMoney(e.target.value)}
                className="w-full p-3 border rounded-lg"
                placeholder="0.00"
              />
            </div>

            <div className="grid grid-rows-2 gap-3">
              <button
                type="submit"
                disabled={!isFormComplete}
                className={`w-full text-white rounded-full py-4 text-sm font-medium ${
                  isFormComplete ? "bg-[#4500FF]" : "bg-[#E2E8F0] cursor-not-allowed"
                }`}
              >
                Submit
              </button>
              <button
                type="button"
                onClick={handleCancel}
                className="text-[#94A3B8] font-semibold hover:text-[#4500FF]"
              >
                Cancel transaction
              </button>
            </div>
          </form>
        </div>
      </div>

      {showPopup && (
        <div className="fixed inset-0 flex items-center justify-center bg-opacity-50 z-50">
          <div className="bg-white p-6 rounded-xl shadow-md text-center max-w-sm w-full">
            <p className="text-lg font-semibold">{popupMessage}</p>
            <div className="mt-4 mx-auto w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        </div>
      )}

      <div className="mt-10 text-center text-[#94A3B8] text-sm">
        <p>Powered by &copy; {new Date().getFullYear()} Mojo Payment Limited</p>
      </div>
    </div>
  );
};

export default OTPConfirmation;
