import { CaretDown, XCircle } from "@phosphor-icons/react";
import { useRef, useState } from "react";

const ClaimsModal = ({ isOpen, onClose }) => {
    const [selectedVehicle, setSelectedVehicle] = useState(
        "Motor Insurance - GX-1923-24"
    );
    const [uploadedFiles, setUploadedFiles] = useState([]);
    const [additionalNotes, setAdditionalNotes] = useState("");
    const fileInputRef = useRef(null);

    const vehicles = [
        {
            vehicleDetail: "Motor Insurance - GX-1923-24",
            expiryDate: "12/12/2023",
        },
        {
            vehicleDetail: "Motor Insurance - GX-2025-25",
            expiryDate: "12/12/2025",
        },
    ];

    const currentVehicle = vehicles.find(
        (v) => v.vehicleDetail === selectedVehicle
    );

    // Check if all required fields are filled
    const isFormValid =
        selectedVehicle &&
        uploadedFiles.length > 0 &&
        additionalNotes.trim().length > 0;

    const handleFileUpload = (event) => {
        const files = Array.from(event.target.files || []);
        const newFiles = files.map((file, index) => ({
            id: Date.now() + index,
            name: file.name,
            type: file.type,
            file: file,
        }));
        setUploadedFiles((prev) => [...prev, ...newFiles]);
        // reset input to upload the same file
        event.target.file = "";
    };

    const removeFile = (fileId) => {
        setUploadedFiles((prev) => prev.filter((file) => file.id !== fileId));
    };

    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-[#FFFFFF] rounded-xl w-full max-w-[420px] max-h-[662px] overflow-y-auto">
                <div className="mb-[18px]">
                    <div className="flex items-center justify-between py-[30px] px-[18px] bg-[#F8FAFC]">
                        <h2 className="text-[#212121] text-lg leading-[100%] tracking-[1%] font-medium">
                            Make a claim
                        </h2>
                        <button onClick={onClose} className="cursor-pointer">
                            <XCircle size={20} />
                        </button>
                    </div>
                </div>
                <div className="px-[22px] pb-18">
                    <div className="border border-[#EFEDE9] bg-[#FBFDFE] rounded-xl py-6 px-[18px]">
                        <div className="py-3 mb-4">
                            <h3 className="text-sm font-medium leading-[140%] mb-1">
                                Select Insurance Policy{" "}
                                <span className="text-[#F04438]">*</span>
                            </h3>

                            {/* vehicle selector */}
                            <div className="relative mb-3">
                                <select
                                    value={selectedVehicle}
                                    onChange={(e) =>
                                        setSelectedVehicle(e.target.value)
                                    }
                                    className="w-full bg-[#FFFFFF] border border-[#E2E8F0] rounded-lg px-4 py-3 pr-10 text-sm text-[#212121] focus:outline-none focus:ring-2 focus:ring-[#4500FF] focus:border-transparent transition-all appearance-none cursor-pointer"
                                >
                                    {vehicles.map((vehicle) => (
                                        <option
                                            key={vehicle.vehicleDetail}
                                            value={vehicle.vehicleDetail}
                                        >
                                            {vehicle.vehicleDetail}
                                        </option>
                                    ))}
                                </select>
                                <CaretDown className="pointer-events-none absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-600" />
                            </div>

                            {/* Expiry Info */}
                            <div>
                                <p className="text-sm text-[#667085] font-medium">
                                    Current Expiry Date is{" "}
                                    <span className="text-[#667085] font-semibold">
                                        {currentVehicle?.expiryDate}
                                    </span>
                                </p>
                            </div>
                        </div>

                        <div className="py-2.5">
                            <h3 className="text-sm font-medium leading-[140%] mb-1">
                                Attach any evidence or documents{" "}
                                <span className="text-[#F04438]">*</span>
                            </h3>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ClaimsModal;
