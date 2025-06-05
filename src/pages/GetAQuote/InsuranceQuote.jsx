import { useState } from "react";
import Header from "./QuoteHeader";
import StepIndicator from "./StepIndicator";
import VehicleDetailsForm from "./VehicleDetailsForm";
import PersonalDetailsForm from "./PersonalDetailsForm";
import AgentSidebar from "./AgentSidebar";

import { useNavigate } from "react-router-dom";




const InsuranceQuote = () => {
    const [step, setStep] = useState(1);
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();
    const [vehicleData, setVehicleData] = useState({
        Usage: "",
        ValueOfVehicle: "",
        PurchaseCurrency: "GHS",
        CubicCapacity: "",
        RegistrationNumber: "",
        registrationType: "Standard",
        YearOfManufacture: "",
        numberOfSeats: "",
        coverPeriod: "",
        noClaimDiscount: "",
        Make: "",
        Model: "",
        CarColour: "",
        increaseTppdl: false,
        buyBackExcess: false,
        tppdlAmount: "",
    });

    const [personalData, setPersonalData] = useState({
        firstName: "",
        lastName: "",
        phoneNumber: "",
        email: "",
    });

    const handleVehicleChange = (field, value) => {
        setVehicleData((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    const handlePersonalChange = (field, value) => {
        setPersonalData((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    const nextStep = () => {
        setStep(2);
    };

    const prevStep = () => {
        setStep(1);
    };

    const calculatePremium = async ({ Usage, RegistrationNumber, CoverType, ValueOfVehicle }) => {
        const payload = {
            Businesstype: "NEW",
            BusinessSource: "AGENT",
            Usage,
            RegistrationNumber,
            CoverType,
            ValueOfVehicle
          };
        
          try {
            const response = await fetch("https://asiac.mojo-pay.com/insurance/motorpremiumcalcallcoverage", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify(payload),
            });
        
            if (!response.ok) {
              throw new Error("Failed to calculate premium");
            }
        
            const result = await response.json();
            return result;
          } catch (error) {
            console.error("Premium calculation error:", error);
            throw error;
          }
        };

        const handleQuoteRedirect = async () => {
            try {
              setIsLoading(true); // Show loading
              const result = await calculatePremium({
                Usage: vehicleData.Usage,
                RegistrationNumber: vehicleData.RegistrationNumber,
                CoverType: vehicleData.CoverType,
                ValueOfVehicle: vehicleData.ValueOfVehicle,
              });
        
              navigate("/process-quote", {
                state: { quote: result, vehicleDetails: vehicleData },
              });
            } catch (error) {
              console.error("Error:", error);
            } finally {
              setIsLoading(false); // Hide loading in case of error
            }
          };
      
    return (
        <div className="container mx-auto px-4 py-10 max-w-7xl">
            <Header />

            <div className="mt-10 flex flex-col lg:flex-row gap-10">
                <div className="flex-1">
                    <div className="bg-white p-8 rounded-xl border border-solid border-[#efede9]">
                        <div className="flex flex-col items-center mb-6">
                            <h1 className="text-2xl font-bold text-[#212121] mb-3">
                                Motor Insurance Quote
                            </h1>
                            <StepIndicator currentStep={step} />
                        </div>

                        {step === 1 && (
                            <VehicleDetailsForm
                                vehicleData={vehicleData}
                                onChange={handleVehicleChange}
                                onNext={nextStep}
                                onSubmit={handleQuoteRedirect}
                                onPrev={prevStep}
                            />
                        )}

                        {step === 2 && (
                            <PersonalDetailsForm
                                personalData={personalData}
                                onChange={handlePersonalChange}
                                onPrev={prevStep}
                                onSubmit={handleQuoteRedirect}
                            />
                        )}
                    </div>
                </div>

                <div className="lg:w-[320px] shrink-0">
                    <AgentSidebar />
                </div>
            </div>
             {/* Loading Modal */}
      {isLoading && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 bg-opacity-40">
        <div className="bg-[#f8f8f8] px-6 py-6 rounded-md text-center shadow-md">
          <p className="text-sm text-[#212121] mb-4">
            Calculating your premium quote
          </p>
          <div className="flex gap-1 justify-center">
            <div className="w-3 h-3 animate-square-pulse bg-black rounded-sm" />
            <div className="w-3 h-3 animate-square-pulse animation-delay-100 bg-black rounded-sm" />
            <div className="w-3 h-3 animate-square-pulse animation-delay-200 bg-black rounded-sm" />
          </div>
        </div>
      </div>
      )}
        </div>
    );
};

export default InsuranceQuote;
