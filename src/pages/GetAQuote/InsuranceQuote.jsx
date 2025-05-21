import { useState } from "react";
import Header from "./QuoteHeader";
import StepIndicator from "./StepIndicator";
import VehicleDetailsForm from "./VehicleDetailsForm";
import PersonalDetailsForm from "./PersonalDetailsForm";
import AgentSidebar from "./AgentSidebar";

const InsuranceQuote = () => {
    const [step, setStep] = useState(1);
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
        Make:'',
        Model:"",
        CarColour:"",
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

    const handleQuoteRedirect = () => {
        console.log("Submitting quote with data:", {
            vehicleData,
            personalData,
        });
        // redirect to process-quote route
        // navigate('/process-quote');
    };

    return (
        <div className="container mx-auto px-4 py-10 max-w-7xl">
            <Header />

            <div className="mt-10 flex flex-col lg:flex-row gap-10">
                <div className="flex-1">
                    <div className="bg-white p-8 rounded-xl border border-solid border-[#efede9] shadow-sm">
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
        </div>
    );
};

export default InsuranceQuote;
