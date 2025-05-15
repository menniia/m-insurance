const FormField = ({ label, required = false, children }) => {
    return (
        <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-2">
                <label className="text-sm font-medium text-[#212121]">
                    {label}
                    {required && <span className="text-[#F04437]">*</span>}
                </label>
            </div>
            {children}
        </div>
    );
};

export default FormField;
