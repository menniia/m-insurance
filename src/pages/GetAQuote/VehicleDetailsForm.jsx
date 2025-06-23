import React, { useEffect, useState } from "react";
import FormSelect from "./FormSelect";
import { X, Info, Question, MapPin, Phone, EnvelopeSimple } from "@phosphor-icons/react";
import FormButton from "./FormButton";
import {
  getCurrency,
  getUsage,
  getCover,
  getRegistration,
  getCoverPeriod,
  getMake,
  getModel,
  getColor,
  getNCD,
  getCoverType,
} from "../../apis/apiservice";

// Mock data

const VehicleDetailsForm = ({
  vehicleData,
  onChange,
  onNext,
  onPrev,
  onSubmit,
}) => {
  const [formValid, setFormValid] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [usageOptions, setUsageOptions] = useState([]);
  const [currencies, setcurrencies] = useState([]);
  const [registrationTypes, setregistrationTypes] = useState([]);
  const [make, setmake] = useState([]);
  const [model, setmodel] = useState([]);
  const [color, setcolor] = useState([]);
  const [coverPeriod, setcoverPeriod] = useState([]);
  const [NCD, setNCD] = useState([]);
  const [CoverType, setcovertype] = useState([]);

  useEffect(() => {
    // Check if required fields are filled
    const requiredFields = [
      "Usage",
      "PurchaseCurrency",
      "ValueOfVehicle",
      "CubicCapacity",
      "RegistrationNumber",
      "YearOfManufacture",
      "numberOfSeats",
      "coverPeriod",
      "CoverType",
      "Make",
      "Model",
      "CarColour",
      "ncd",
    ];

    const valid = requiredFields.every((field) => vehicleData[field]);
    setFormValid(valid);

    const fetchUsageOptions = async () => {
      try {
        const response = await getUsage();
        // Assuming the response is an array of objects like { code: 'PRV', name: 'Private' }
        const formattedOptions = response.map((item) => ({
          value: item.Code,
          label: `${item.Code}, ${item.Description}`,
        }));
        setUsageOptions(formattedOptions);
      } catch (error) {
        console.error("Error fetching usage options:", error);
      }
    };

    const fetchCurencies = async () => {
      try {
        const response = await getCurrency();
        // Assuming the response is an array of objects like { code: 'PRV', name: 'Private' }
        const formattedOptions = response.map((item) => ({
          value: item.Code,
          label: `${item.Description}`,
        }));
        setcurrencies(formattedOptions);
      } catch (error) {
        console.error("Error fetching Currency options:", error);
      }
    };

    const fetchregistrationTypes = async () => {
      try {
        const response = await getRegistration();
        // Assuming the response is an array of objects like { code: 'PRV', name: 'Private' }
        const formattedOptions = response.map((item) => ({
          value: item.Code,
          label: `${item.Description}`,
        }));
        setregistrationTypes(formattedOptions);
      } catch (error) {
        console.error("Error fetching Currency options:", error);
      }
    };

    const fetchMake = async () => {
      try {
        const response = await getMake();
        // Assuming the response is an array of objects like { code: 'PRV', name: 'Private' }
        const formattedOptions = response.map((item) => ({
          value: item.Code,
          label: `${item.Description}`,
        }));
        setmake(formattedOptions);
      } catch (error) {
        console.error("Error fetching Currency options:", error);
      }
    };
    const fetchModel = async () => {
      try {
        const response = await getModel();
        // Assuming the response is an array of objects like { code: 'PRV', name: 'Private' }
        const formattedOptions = response.map((item) => ({
          value: item.Code,
          label: `${item.Description}`,
        }));
        setmodel(formattedOptions);
      } catch (error) {
        console.error("Error fetching Currency options:", error);
      }
    };

    const fetchColor = async () => {
      try {
        const response = await getColor();
        // Assuming the response is an array of objects like { code: 'PRV', name: 'Private' }
        const formattedOptions = response.map((item) => ({
          value: item.Code,
          label: `${item.Description}`,
        }));
        setcolor(formattedOptions);
      } catch (error) {
        console.error("Error fetching Currency options:", error);
      }
    };

    const fetchCoverPeriod = async () => {
      try {
        const response = await getCoverPeriod();
        // Assuming the response is an array of objects like { code: 'PRV', name: 'Private' }
        const formattedOptions = response.map((item) => ({
          value: item.Code,
          label: `${item.Description}`,
        }));
        setcoverPeriod(formattedOptions);
      } catch (error) {
        console.error("Error fetching Currency options:", error);
      }
    };

    const fetchCovertype = async () => {
      try {
        const response = await getCoverType();
        // Assuming the response is an array of objects like { code: 'PRV', name: 'Private' }
        const formattedOptions = response.map((item) => ({
          value: item.Code,
          label: `${item.Description}`,
        }));
        setcovertype(formattedOptions);
      } catch (error) {
        console.error("Error fetching Currency options:", error);
      }
    };

    const fetchNCD = async () => {
      try {
        const response = await getNCD();
        // Assuming the response is an array of objects like { code: 'PRV', name: 'Private' }
        const formattedOptions = response.map((item) => ({
          value: item.Code,
          label: `${item.Description}`,
        }));
        setNCD(formattedOptions);
      } catch (error) {
        console.error("Error fetching Currency options:", error);
      }
    };

    fetchUsageOptions();
    fetchCurencies();
    fetchMake();
    fetchCoverPeriod();
    fetchModel();
    fetchColor();
    fetchregistrationTypes();
    fetchNCD();
    fetchCovertype();
  }, [vehicleData]);

  return (
    <div className="flex flex-col gap-6">
      <div className="bg-[#FAFAFA] px-3 py-4 rounded-md text-left w-32">
        <span className="text-sm text-[#94A3B8] font-normal leading-[100%] tracking-[1.5%]">
          Vehicle Details
        </span>
      </div>

      <div className="p-4 border border-solid border-[#f4f4f4] rounded-md">
        <div className="flex flex-col gap-10">
          {/* Usage Field */}
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <label className="text-sm font-medium text-[#212121]">
                Usage<span className="text-[#f04437]">*</span>
              </label>
              <button type="button" onClick={() => setShowModal(true)}>
                <Question className="w-4 h-4 text-[#94A3B8] cursor-pointer" />
              </button>
            </div>
            <FormSelect
              options={usageOptions}
              value={vehicleData.Usage}
              onChange={(value) => onChange("Usage", value)}
              placeholder="Usage"
            />
          </div>

          {/* Value of vehicle and Cubic Capacity row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <label className="text-sm font-medium text-[#212121]">
                  Value of vehicle
                  <span className="text-[#f04437]">*</span>
                </label>
              </div>
              <div className="flex rounded-lg border border-gray-300 overflow-hidden">
                <select
                  value={vehicleData.PurchaseCurrency}
                  onChange={(e) => onChange("PurchaseCurrency", e.target.value)}
                  className="px-4 py-3 text-sm focus:outline-none"
                >
                  {currencies.map((curr) => (
                    <option key={curr.value} value={curr.value}>
                      {curr.label}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  value={vehicleData.ValueOfVehicle}
                  onChange={(e) => onChange("ValueOfVehicle", e.target.value)}
                  placeholder="Enter Value"
                  className="flex-1 px-4 py-3 text-sm focus:outline-none"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <label className="text-sm font-medium text-[#212121]">
                  Cubic Capacity (CC)
                  <span className="text-[#f04437]">*</span>
                </label>
              </div>
              <div className="relative">
                <input
                  type="text"
                  value={vehicleData.CubicCapacity}
                  onChange={(e) => onChange("CubicCapacity", e.target.value)}
                  placeholder="Not less than 110"
                  className="w-full pl-3 pr-10 py-3 text-base bg-white border border-gray-300 rounded-lg focus:outline-none"
                />
                <Info className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <label className="text-sm font-medium text-[#212121]">
                  Registration number
                  <span className="text-[#f04437]">*</span>
                </label>
              </div>
              <div className="flex rounded-lg border border-gray-300 overflow-hidden">
                <select
                  value={vehicleData.registrationType}
                  onChange={(e) => onChange("registrationType", e.target.value)}
                  className="bg-gray-50 px-4 py-3 text-sm border-r border-gray-300 focus:outline-none"
                >
                  {registrationTypes.map((type) => (
                    <option key={type.value} value={type.value}>
                      {type.label}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  value={vehicleData.RegistrationNumber}
                  onChange={(e) =>
                    onChange("RegistrationNumber", e.target.value)
                  }
                  placeholder="Enter text"
                  className="flex-1 px-4 py-3 text-sm focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Registration, Year, and Seats row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <label className="text-sm font-medium text-[#212121]">
                  Year of Manufacture
                  <span className="text-[#f04437]">*</span>
                </label>
              </div>
              <input
                type="text"
                value={vehicleData.YearOfManufacture}
                onChange={(e) => onChange("YearOfManufacture", e.target.value)}
                placeholder="2024"
                className="block w-full rounded-lg border border-gray-300 px-3 py-3 text-base focus:outline-none"
              />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <label className="text-sm font-medium text-[#212121]">
                  Number of Seats
                  <span className="text-[#f04437]">*</span>
                </label>
              </div>
              <input
                type="text"
                value={vehicleData.numberOfSeats}
                onChange={(e) => onChange("numberOfSeats", e.target.value)}
                placeholder="4"
                className="block w-full rounded-lg border border-gray-300 px-3 py-3 text-base focus:outline-none"
              />
            </div>

            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <label className="text-sm font-medium text-[#212121]">
                  Renewal Date
                  <span className="text-[#f04437]">*</span>
                </label>
              </div>
              <div className="flex rounded-lg border border-gray-300 overflow-hidden">
                <input
                  type="date"
                  value={vehicleData.RenewalDate}
                  onChange={(e) => onChange("RenewalDate", e.target.value)}
                  placeholder="Enter text"
                  className="flex-1 px-4 py-3 text-sm focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <label className="text-sm font-medium text-[#212121]">
                  Model
                  <span className="text-[#f04437]">*</span>
                </label>
              </div>
              <FormSelect
                options={model}
                value={vehicleData.Model}
                onChange={(value) => onChange("Model", value)}
                placeholder="Model"
              />
            </div>

            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <label className="text-sm font-medium text-[#212121]">
                  Make
                  <span className="text-[#f04437]">*</span>
                </label>
              </div>
              <FormSelect
                options={make}
                value={vehicleData.Make}
                onChange={(value) => onChange("Make", value)}
                placeholder="Make"
                isSearchable={true}
              />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <label className="text-sm font-medium text-[#212121]">
                  Color
                  <span className="text-[#f04437]">*</span>
                </label>
              </div>
              <FormSelect
                options={color}
                value={vehicleData.CarColour}
                onChange={(value) => onChange("CarColour", value)}
                placeholder="Select Color"
              />
            </div>
          </div>

          {/* Cover Period and NCD row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <label className="text-sm font-medium text-[#212121]">
                  Cover Period
                  <span className="text-[#f04437]">*</span>
                </label>
              </div>
              <FormSelect
                options={coverPeriod}
                value={vehicleData.coverPeriod}
                onChange={(value) => onChange("coverPeriod", value)}
                placeholder="Select a Cover Period"
              />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <label className="text-sm font-medium text-[#212121]">
                  Cover Type
                  <span className="text-[#f04437]">*</span>
                </label>
              </div>
              <FormSelect
                options={CoverType}
                value={vehicleData.CoverType}
                onChange={(value) => onChange("CoverType", value)}
                placeholder="Select a Cover Type"
              />
            </div>

            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <label className="text-sm font-medium text-[#212121]">
                  Years of No Claim Discount (NCD)
                  <span className="text-[#f04437]">*</span>
                </label>
              </div>
              <FormSelect
                options={NCD}
                value={vehicleData.NCD}
                onChange={(value) => onChange("ncd", value)}
                placeholder="Select ncd"
              />
            </div>
          </div>

          {/* TPPDL Section */}
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-2.5">
              <span className="font-medium text-[#212121] text-base">
                TPPDL Info
              </span>
              <Question className="w-4 h-4 text-[#94A3B8] cursor-pointer" 
               onClick={() => setIsOpen(true)}/>
            </div>

            <div className="flex flex-col gap-3 bg-[#f9f9f9]">
              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="p-6 flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="increaseTppdl"
                    checked={vehicleData.increaseTppdl}
                    onChange={(e) =>
                      onChange("increaseTppdl", e.target.checked)
                    }
                    className="w-4 h-4 text-[#69e07a] bg-white border-gray-300 rounded focus:ring-[#69e07a]"
                  />
                  <label
                    htmlFor="increaseTppdl"
                    className="text-sm font-medium text-[#212121]"
                  >
                    Increase Third Party Property Damage Limit?
                  </label>
                </div>

                <div className="p-6 flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="buyBackExcess"
                    checked={vehicleData.buyBackExcess}
                    onChange={(e) =>
                      onChange("buyBackExcess", e.target.checked)
                    }
                    className="w-4 h-4 text-[#69e07a] bg-white border-gray-300 rounded focus:ring-[#69e07a]"
                  />
                  <label
                    htmlFor="buyBackExcess"
                    className="text-sm font-medium text-[#212121]"
                  >
                    Buy Back Excess
                  </label>
                </div>
              </div>

              {vehicleData.increaseTppdl && (
                <div className="px-6 pb-6">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-medium text-[#212121]">
                      Increase standard default TPPDL
                      <span className="text-[#f04437]">*</span>
                    </label>
                    <div className="flex items-center border border-solid border-gray-300 rounded-lg overflow-hidden">
                      <div className="inline-flex items-center px-3.5 py-3 bg-gray-50 rounded-l-lg">
                        <span className="text-base text-[#212121] font-normal">
                          GHS
                        </span>
                      </div>
                      <input
                        type="text"
                        value={vehicleData.tppdlAmount}
                        onChange={(e) =>
                          onChange("tppdlAmount", e.target.value)
                        }
                        placeholder="Default from 5,000 to 50,000"
                        className="flex-1 px-3.5 py-3 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-between gap-6 mt-4">
        <FormButton onClick={onPrev} variant="secondary" disabled={false}>
          Go back
        </FormButton>
        <FormButton onClick={onSubmit} variant="primary" disabled={!formValid}>
          Submit for quote
        </FormButton>
      </div>
      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-transparent backdrop-blur-sm bg-opacity-40 flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl relative">
            <div className="relative bg-[#F2F2F2] rounded-t-lg">
              <h2 className="text-base font-medium text-[#000] px-4 py-3">
                Note
              </h2>
              <button 
              onClick={() => setShowModal(false)}
               className="absolute top-0 right-0 w-7 h-7 m-2 flex items-center justify-center rounded-full border border-gray-900 hover:bg-gray-100 transition cursor-pointer">
                <X className="w-4 h-4 text-gray-900" />
              </button>
            </div>
            <div className="px-4 py-3">
              {/* Modal Content */}
              <h2 className="text-lg font-bold text-center mb-6">
                USAGE GUIDE
              </h2>

              <div className="p-10 bg-[#F7F7F7]">
                <div className="grid grid-cols-2 gap-6 text-sm text-[#212121]">
                  <div>
                    <h3 className="font-semibold mb-2">
                      INDIVIDUAL PRIVATE CAR
                    </h3>
                    <ul className="list-disc list-inside space-y-1">
                      <li>Individual SUV</li>
                      <li>Individual SALOON</li>
                      <li>Individual Sports car</li>
                      <li>Individual vehicles etc.</li>
                    </ul>

                    <h3 className="font-semibold mt-4 mb-2">
                      COMPANY PRIVATE CAR
                    </h3>
                    <ul className="list-disc list-inside space-y-1">
                      <li>Company SUV</li>
                      <li>Company SALOON</li>
                      <li>Company VAN</li>
                      <li>Company, government, institutions etc.</li>
                    </ul>

                    <h3 className="font-semibold mt-4 mb-2">HIRING CARS</h3>
                    <ul className="list-disc list-inside space-y-1">
                      <li>Uber, Bolt, Yango, any car app in this category</li>
                      <li>Any car for hiring business</li>
                      <li>Etc.</li>
                    </ul>

                    <h3 className="font-semibold mt-4 mb-2">PRIVATE BUS</h3>
                    <ul className="list-disc list-inside space-y-1">
                      <li>Buses for private use</li>
                      <li>Buses for personal use</li>
                    </ul>

                    <h3 className="font-semibold mt-4 mb-2">TAXI</h3>
                    <ul className="list-disc list-inside space-y-1">
                      <li>Any taxi</li>
                    </ul>

                    <h3 className="font-semibold mt-4 mb-2">PICKUPS</h3>
                    <ul className="list-disc list-inside space-y-1">
                      <li>Pickups</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">TRUCKS</h3>
                    <ul className="list-disc list-inside space-y-1">
                      <li>Trucks</li>
                      <li>Tipper trucks</li>
                      <li>Trailers for containers</li>
                    </ul>

                    <h3 className="font-semibold mt-4 mb-2">PUBLIC BUS</h3>
                    <ul className="list-disc list-inside space-y-1">
                      <li>207, Trotro etc.</li>
                      <li>Metro mass, STC, Vip, OA. etc.</li>
                      <li>For Commercial use</li>
                    </ul>

                    <h3 className="font-semibold mt-4 mb-2">
                      MOTOR CYCLE INDIVIDUAL
                    </h3>
                    <ul className="list-disc list-inside space-y-1">
                      <li>Motor Bike</li>
                      <li>Tricycle</li>
                      <li>For personal use etc.</li>
                    </ul>

                    <h3 className="font-semibold mt-4 mb-2">
                      SPECIAL VEHICLES USED ON SITE
                    </h3>
                    <ul className="list-disc list-inside space-y-1">
                      <li>Bulldozers</li>
                      <li>Crawlers</li>
                      <li>Excavators</li>
                      <li>Used on road etc.</li>
                    </ul>

                    <h3 className="font-semibold mt-4 mb-2">
                      SPECIAL VEHICLES USED ON ROAD
                    </h3>
                    <ul className="list-disc list-inside space-y-1">
                      <li>Lowbed</li>
                      <li>Bullion vans</li>
                      <li>Excavators</li>
                      <li>Bulldozers</li>
                      <li>Used on site. etc.</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

       {/* Modal */}
       {isOpen && (
         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30">
         <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-6 relative">
           {/* Close Button */}
           <button
             onClick={() => setIsOpen(false)}
             className="absolute top-4 right-4 w-7 h-7 flex items-center justify-center rounded-full border border-gray-300 hover:bg-gray-100 transition cursor-pointer"
           >
             <X className="w-4 h-4 text-gray-500" />
           </button>

           {/* Modal Content */}
           <h2 className="text-lg font-semibold text-center text-[#212121] mb-3">
             TPPDL Info
           </h2>
           <p className="text-sm text-gray-700 mb-4 text-center">
             TPPDL stands for "Third Party Property Damage Liability." It is a
             type of insurance coverage that protects you from financial
             liability if you cause damage to someone else's property while
             driving your vehicle. This does not cover injuries to the third
             party, which are typically covered under a different section of
             third–party insurance.
           </p>

           {/* Contact Section */}
           <div className=" rounded-lg p-4 mt-2 text-sm text-[#64748B]">
             <p className="text-center font-medium mb-3">For more info, contact</p>
             <div className="flex items-start gap-2 mb-2 text-[#000]">
               <MapPin className="w-4 h-4 mt-0.5 " />
               <span>#36 Rolyat, Kokomlemle, Accra, Ghana</span>
             </div>
             <div className="flex items-start gap-2 mb-2 text-[#000]">
               <Phone className="w-4 h-4 mt-0.5" />
               <a href="tel:+233550393933" className="text-[#000] hover:underline">
                 +233 55 039 3933
               </a>
             </div>
             <div className="flex items-start gap-2 text-[#000]">
               <EnvelopeSimple className="w-4 h-4 mt-0.5" />
               <a href="mailto:info@insuranceforafrica.com" className="text-[#000] hover:underline">
                 info@insuranceforafrica.com
               </a>
             </div>
           </div>
         </div>
       </div>
      )}
    </div>
  );
};

export default VehicleDetailsForm;
