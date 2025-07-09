import { CaretDown, File, PlusCircle, XCircle } from "@phosphor-icons/react";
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

    // change this to the document icon
    const getFileTypeColor = (type) => {
        if (type.includes("pdf")) return "bg-red-100 text-red-600";
        if (type.includes("image")) return "bg-pink-100 text-pink-600";
        return "bg-blue-100 text-blue-600";
    };

    const getFileTypeLabel = (type) => {
        if (type.includes("pdf")) return "PDF";
        if (type.includes("image")) return "PNG";
        return "FILE";
    };

    const handleSubmit = () => {
        if (isFormValid) {
            console.log("submitting claim", {
                vehicle: selectedVehicle,
                files: uploadedFiles,
                notes: additionalNotes,
            });
            // handle form submission
            onClose();
        }
    };

    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-[#FFFFFF] rounded-xl w-full max-w-[420px] max-h-[738px] overflow-y-auto">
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
                            <h3 className="text-xs font-medium leading-[140%] mb-1">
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

                        {/* attach files */}
                        <div className="py-2.5">
                            <h3 className="text-xs font-medium leading-[140%] mb-1">
                                Attach any evidence or documents{" "}
                                <span className="text-[#F04438]">*</span>
                            </h3>

                            {/* file upload area */}
                            <div
                                onClick={() => fileInputRef.current?.click()}
                                className="border border-dashed border-[#E2E8F0] rounded-lg py-[9px]"
                            >
                                <div className="flex items-center">
                                    {/* File icon */}
                                    <div className="pl-[9px] pr-[9px]">
                                        <File
                                            size={18}
                                            className="text-[#94A3B8] pointer-events-none"
                                        />
                                    </div>

                                    <div className="flex-1 pl-[6px] pr-[6px] cursor-pointer">
                                        {uploadedFiles.length > 0 ? (
                                            <span className="font-medium text-sm leading-[160%] -tracking-[0.5%]">
                                                Uploaded {uploadedFiles.length}{" "}
                                                files
                                            </span>
                                        ) : (
                                            <span className="text-sm text-[#E2E8F0] leading-[160%] -tracking-[0.5%]">
                                                Attach files
                                            </span>
                                        )}
                                    </div>

                                    <div className="pl-[9px] pr-[9px] cursor-pointer">
                                        <PlusCircle
                                            size={18}
                                            className="text-[#94A3B8]"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* upload files display */}
                            {uploadedFiles.length > 0 && (
                                <div className="mt-[9px]">
                                    {uploadedFiles.map((file) => (
                                        <div
                                            key={file.id}
                                            className="flex items-center justify-between p-1.5 bg-[#F1F5F9] border border-[#F7F7F7] rounded-lg"
                                        >
                                            <div className="flex items-center space-x-3">
                                                <div
                                                    className={`px-2 py-1 rounded text-xs font-semibold leading-[160%] -tracking-[0.5%] ${getFileTypeColor(
                                                        file.type
                                                    )}`}
                                                >
                                                    {getFileTypeLabel(
                                                        file.type
                                                    )}
                                                </div>
                                                <span className="text-xs font-semibold leading-[160%] -tracking-[0.5%]">
                                                    {file.name}
                                                </span>
                                            </div>
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    removeFile(file.id);
                                                }}
                                            >
                                                <XCircle
                                                    size={14}
                                                    className="text-[#991B1B] cursor-pointer"
                                                />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}
                            <p className="font-medium text-xs leading-[100%] text-[#667085] mt-[9px]">
                                Upload Limit size 10MB
                            </p>

                            <input
                                type="file"
                                ref={fileInputRef}
                                multiple
                                accept=".pdf,.png,.jpg,.jpeg,.doc,.docx"
                                onChange={handleFileUpload}
                                className="hidden"
                            />
                        </div>

                        {/* additional notes */}
                        <div className="py-2.5">
                            <h3 className="font-medium text-xs leading-[140%]">
                                Additional notes or comments{" "}
                                <span className="text-[#F04438]">*</span>
                            </h3>
                            <textarea
                                value={additionalNotes}
                                onChange={(e) =>
                                    setAdditionalNotes(e.target.value)
                                }
                                placeholder="Tell us more about this request"
                                className="w-full py-[9px] px-[10.5px] rounded-lg bg-[#FFFFFF] border border-[#E2E8F0] resize-none placeholder:text-sm placeholder:text-[#E2E8F0] text-[#1E293B] leading-[160%] -tracking-[0.5%]"
                            />
                        </div>

                        <button
                            onClick={handleSubmit}
                            disabled={!isFormValid}
                            className={`w-full mt-[18px] py-[15px] px-6 leading-[100%] -tracking-[1%] text-sm font-semibold rounded-[18px] ${
                                isFormValid
                                    ? "bg-[#4500FF] text-[#FFFFFF] cursor-pointer"
                                    : "bg-[#E2E8F0] text-[#94A3B8] cursor-not-allowed"
                            }`}
                        >
                            Send claim request
                        </button>
                    </div>
                </div>

                {/* close button */}
                <div className="mt-6 p-[18px] text-center">
                    <button
                        onClick={onClose}
                        className="cursor-pointer font-medium text-sm leading-[100%] tracking-[1%] border border-[#F8FAFC] py-[10.5px] px-6 rounded-sm"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ClaimsModal;
