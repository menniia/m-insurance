import { Folder } from "@phosphor-icons/react";

const EmptyState = () => {
    return (
        <div className="flex flex-col items-center justify-center py-16  px-4 bg-[#F7F7F7] rounded-lg border-t-2 border-[#212121]">
            <div className="mb-4">
                <Folder size={128} className="text-[#E2E8F0]" />
            </div>
            <p className="text-[#94A3B8] font-bold leading-[90%] text-sm">
                NO CLAIMS AT THE MOMENT
            </p>
        </div>
    );
};

export default EmptyState;
