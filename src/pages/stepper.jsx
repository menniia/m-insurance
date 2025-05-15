import React, { useEffect, useState } from "react";
import { FaRegQuestionCircle } from "react-icons/fa";
import { IoInformationCircleOutline } from "react-icons/io5";
import { RiArrowDropDownLine } from "react-icons/ri";
import logo from "../assets/images/logo.svg";
import image14 from "../assets/images/image14.png";
import { useNavigate } from "react-router-dom";

import Step1 from "./stepper1";
import Step2 from "./stepper2";

const Stepper = () => {
  const navigate = useNavigate();

  const [step, setStep] = useState(1); // Track current step

  const [vehicleData, setVehicleData] = useState({
    make: "",
    model: "",
    year: "",
  });

  const isStep1Complete =
    vehicleData.make && vehicleData.model && vehicleData.year;

  const handleChange = (field, value) => {
    setVehicleData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // Move to the next step
  const nextStep = () => {
    if (isStep1Complete) {
      setStep(2);
    }
  };

  // Move to the previous step
  const prevStep = () => {
    if (step === 1) {
      navigate(-1); // go back to the previous page
    } else if (step === 2) {
      setStep(1); // go back to step 1
    }
  };

  const handleQuoteRedirect = () => {
    navigate("/process-quote");
  };

  return (
    <>
      <div className="bg-[#fbfdfe] flex flex-row justify-center w-full">
        <div className="bg-[#fbfdfe] w-[1440px] h-[1180px] relative">
          <div className="inline-flex items-center gap-2 absolute top-10 left-[150px]">
            <img
              className="relative w-[150px] h-8"
              alt="Original on"
              src={logo}
            />

            <div className="gap-10 inline-flex items-center relative flex-[0_0_auto]">
              <div className="inline-flex items-center gap-2 relative flex-[0_0_auto]">
                <div className="relative w-fit mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-Medium',Helvetica] font-medium text-[#69e07a] text-lg tracking-[0.18px] leading-[16.2px] whitespace-nowrap">
                  Insurance
                </div>
              </div>
            </div>
          </div>

          <div className="inline-flex items-start gap-10 absolute top-[120px] left-[150px]">
            <div className="flex flex-col w-[773px] items-center gap-4 px-4 py-8 relative bg-[#ffffff] rounded-xl border border-solid border-[#efede9]">
              <div className="flex-col gap-3 flex items-center justify-center relative self-stretch w-full flex-[0_0_auto]">
                <div className="relative w-fit mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-Bold',Helvetica] font-bold text-mojoprimarydark-text text-2xl text-center tracking-[-0.36px] leading-[28.8px] whitespace-nowrap">
                  Motor Insurance Quote
                </div>

                <div className="flex items-start gap-3 px-3 py-3.5 relative self-stretch w-full flex-[0_0_auto] rounded-xl">
                  <div
                    className={`inline-flex flex-col items-center justify-center pt-[6.31px] pb-[6.49px] px-[13px] relative flex-[0_0_auto] rounded-[80px] ${
                      step === 1 ? "bg-[#69e07a] text-white" : "bg-gray-300"
                    }`}
                  >
                    <div className="relative w-fit mt-[-1.00px] font-extrabold text-[#ffffff] text-[13px] text-center tracking-[-0.13px] leading-[13px] whitespace-nowrap">
                      1
                    </div>
                  </div>

                  <div className="flex flex-col items-start gap-1.5 relative flex-1 grow">
                    <div className="relative w-fit mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-Medium',Helvetica] font-medium text-mojoprimarydark-text text-sm tracking-[-0.14px] leading-[14px] whitespace-nowrap">
                      Vehicle Details
                    </div>

                    <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
                      <p className="relative self-stretch mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-Regular',Helvetica] font-normal text-gray-600 text-xs tracking-[0.12px] leading-[16.8px]">
                        Tell us about your vehicle
                      </p>
                    </div>
                  </div>

                  <div
                    className={`inline-flex flex-col items-center justify-center pt-[6.31px] pb-[6.49px] px-[13px] relative flex-[0_0_auto] rounded-[80px] ${
                      step === 2 ? "bg-[#69e07a] text-white" : "bg-gray-300"
                    }`}
                  >
                    <div className="relative w-fit mt-[-1.00px] font-extrabold text-[#ffffff] text-[13px] text-center tracking-[-0.13px] leading-[13px] whitespace-nowrap">
                      2
                    </div>
                  </div>

                  <div className="flex flex-col items-start gap-1.5 relative flex-1 grow">
                    <div className="relative w-fit mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-Medium',Helvetica] font-medium text-mojoprimarydark-text text-sm tracking-[-0.14px] leading-[14px] whitespace-nowrap">
                      Personal Details
                    </div>

                    <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
                      <p className="relative self-stretch mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-Regular',Helvetica] font-normal text-gray-600 text-xs tracking-[0.12px] leading-[16.8px]">
                        Ready to submit your quote
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              {step === 1 && <Step1 />}
              {step === 2 && <Step2 />}

              <div className="flex justify-between mt-6 items-start gap-6 self-stretch w-full flex-[0_0_auto] relative">
                {step >= 1 && (
                  <button
                    onClick={prevStep}
                    className="cursor-pointer items-center justify-center gap-2 px-6 py-5 flex-1 grow bg-mojoprimarywhite-sand rounded-3xl border border-solid border-gray-100 flex relative w-fit mt-[-1.00px] font-semibold text-mojoprimarydark-text text-lg text-center"
                  >
                    Go back
                  </button>
                )}
                {step < 2 ? (
                  <button
                    onClick={nextStep}
                    className="all-[unset] box-border flex items-center justify-center gap-2 px-8 py-5 relative flex-1 grow  bg-gray-200 rounded-3xl  w-fit mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold text-gray-400 text-lg text-center tracking-[-0.18px] leading-[18px] whitespace-nowrap"
                  >
                    Continue
                  </button>
                ) : (
                  <button
                    onClick={handleQuoteRedirect}
                    className="all-[unset] box-border flex items-center justify-center gap-2 px-8 py-5 relative flex-1 grow bg-[#4500ff] rounded-3xl  w-fit mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold text-gray-100 text-lg text-center tracking-[-0.18px] leading-[18px] whitespace-nowrap"
                  >
                    Submit to Quote
                  </button>
                )}
              </div>
            </div>

            <div className="flex flex-col w-[312.75px] items-start gap-[18px] p-[7.5px] relative rounded-[3px] border-[0.75px] border-solid border-[#f4f4f4]">
              <div className="gap-[7.5px] flex items-center justify-center relative self-stretch w-full flex-[0_0_auto]">
                <div className="relative w-fit mt-[-0.75px] [font-family:'Plus_Jakarta_Sans-Bold',Helvetica] font-bold text-mojoprimarydark-text text-lg text-center tracking-[-0.27px] leading-[21.6px] whitespace-nowrap">
                  Online Agent
                </div>
              </div>

              <img
                className="relative self-stretch w-full h-[211.5px] object-cover"
                alt="Image"
                src={image14}
              />

              <div className="flex flex-col items-center justify-center gap-[18px] px-10 py-[18px] relative self-stretch w-full flex-[0_0_auto] bg-[#f7f7f7] rounded-[3px]">
                <div className="relative w-fit mt-[-0.75px] [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold text-mojoprimarydark-text text-sm tracking-[0.21px] leading-[14px] whitespace-nowrap">
                  Talk to us
                </div>

                <div className="inline-flex flex-col items-start gap-3 relative flex-[0_0_auto] ml-[-16.88px] mr-[-16.88px]">
                  <div className="inline-flex items-center gap-[7.5px] relative flex-[0_0_auto]">
                    {/* <MapPin className="!relative !w-3 !h-3" /> */}
                    <p className="relative w-fit mt-[-0.75px] [font-family:'Plus_Jakarta_Sans-Medium',Helvetica] font-medium text-black text-xs tracking-[0.18px] leading-3 whitespace-nowrap">
                      {" "}
                      #36 Rolyat, Kokomlemle, Accra, Ghana
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-[7.5px] relative flex-[0_0_auto]">
                    {/* <Phone className="!relative !w-3 !h-3" /> */}
                    <p className="relative w-fit mt-[-0.75px] [font-family:'Plus_Jakarta_Sans-Medium',Helvetica] font-medium text-black text-xs tracking-[0.18px] leading-3 whitespace-nowrap">
                      <span className="tracking-[0.02px]"> </span>

                      <a
                        href="tel:+233 55 039 9393"
                        rel="noopener noreferrer"
                        target="_blank"
                      >
                        <span className="tracking-[0.02px] underline">
                          +233 55 039 9393
                        </span>
                      </a>
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-[7.5px] relative flex-[0_0_auto]">
                    {/* <Envelope className="!relative !w-3 !h-3" /> */}
                    <div className="relative w-fit mt-[-0.75px] [font-family:'Plus_Jakarta_Sans-Medium',Helvetica] font-medium text-black text-xs tracking-[0.18px] leading-3 underline whitespace-nowrap">
                      info@insuranceforafrica.com
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Stepper;
