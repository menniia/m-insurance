const QuickActionsPopUp = ({ isOpen, onClose }) => {
    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-[#FFFFFF] rounded-xl w-full max-w-[560px] max-h-[587px] overflow-y-auto">
                <div className="p-6">
                    <div className="flex justify-between items-center mb-8">
                        <h2 className="font-medium text-lg leading-[100%] tracking-[1%]">
                            Quick Actions
                        </h2>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default QuickActionsPopUp;
