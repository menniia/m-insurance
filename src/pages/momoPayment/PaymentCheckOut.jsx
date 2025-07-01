import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router";

const PaymentCheckOut = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [showLoadingImage, setShowLoadingImage] = useState(true);
  const data = location.state;

//   const { name, phoneNumber, email, amount, network, order_id } = location.state || {};

  useEffect(() => {
    setTimeout(() => {
      setShowLoadingImage(false);
    }, 3000);
  }, []);

  const handleSubmit = async () => {
    try {
        const response = await fetch("https://asiac.mojo-pay.com/v1/integrations/getpaymentstatus", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                name: data?.name || "",
                mobile: data?.phoneNumber || "",
                email: data?.email || "",
                FeeTypeCode: "",
                amount: data?.amount || "",
                mobile_network: data?.network || "",
                order_id: data?.order_id || data?.generatedOrderId || ""
            })
        });

        const result = await response.json();

        if (result?.status_message === "PAID") {
            navigate("/payment-message", { state: data });
        } else {
            navigate("/payment-failed", { state: data });
        }
    } catch (error) {
        console.error("Error confirming payment:", error);
        navigate("/payment-failed", { state: data });
    }
};

  return (
    <div className="min-height-screen bg-[#FBFDFE] py-10 px-4 sm:px-6 lg:px[150px]">
      <div className="max-w-[1140px] mx-auto">
        <header className="grid grid-rows-2 gap-2">
          <h3 className="text-2xl font-bold text-center tracking-[-0.36px] leading-[28.8px] whitespace-nowrap">
            Momo Payment
          </h3>
          <p className="text-xs font-medium text-center tracking-[-0.12px] leading-[16.8px]">
            Payment
          </p>
        </header>

        <div className="bg-white text-center rounded-2xl border border-[#F5F5F3] shadow-lg p-6 md:p-8">
          <span className="text-[#ADB9C8] text-sm p-2 rounded-sm bg-[#FAFAFA]">
            Policy Renewal
          </span>

          <div className="grid grid-rows-3 mt-4">
            <div className="flex justify-center py-3 pr-3 pl-[14px]">
              <img
                src="./images/DeviceMobile.svg"
                alt=""
                className="w-16 h-16 bg-[#F7F7F7] rounded-lg"
              />
            </div>
            <div>
              <p className="text-[14px] font-bold leading-[28.8px] md:text-2xl">
                Check your phone for prompt to complete payment
              </p>
            </div>
            <div className="flex items-center justify-center">
              {showLoadingImage ? (
                <img
                  src="./images/loading.svg"
                  alt=""
                  className="w-13 h-23"
                />
              ) : (
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="bg-[#212121] text-white py-2 px-6 rounded-3xl md:py-5 md:px-14 cursor-pointer hover:bg-[#414040]"
                >
                  Confirm Payment
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="mt-10 text-center text-[#94A3B8] text-sm leading-[14px]">
        <p>
        Powered by &copy; {new Date().getFullYear()} Mojo Payment Limited
        </p>
      </div>
    </div>
  );
};

export default PaymentCheckOut;
